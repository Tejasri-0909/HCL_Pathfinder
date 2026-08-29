import bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';
import { User } from '../models/User.model';
import { LearnerProfile } from '../models/LearnerProfile.model';
import { env } from '../config/env';

export class AuthService {
  private generateTokens(payload: object) {
    const accessToken = jwt.sign(payload, env.JWT_ACCESS_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
  }

  async register(data: any) {
    const { email, password, firstName, lastName } = data;
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new Error('Email already in use');

    const hashedPassword = await bcrypt.hash(password, env.BCRYPT_SALT_ROUNDS);
    const user = await User.create({ email, passwordHash: hashedPassword, firstName, lastName, role: 'learner' });
    await LearnerProfile.create({ userId: user._id });

    const tokens = this.generateTokens({ userId: user._id, email: user.email, role: user.role });
    return { user: { id: user._id, email: user.email, firstName, lastName }, ...tokens };
  }

  async login(data: any) {
    const { email, password } = data;
    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user) throw new Error('Invalid credentials');

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) throw new Error('Invalid credentials');

    user.lastLoginAt = new Date();
    await user.save();

    const tokens = this.generateTokens({ userId: user._id, email: user.email, role: user.role });
    return { user: { id: user._id, email: user.email, firstName: user.firstName, lastName: user.lastName }, ...tokens };
  }

  async refreshToken(token: string) {
    const decoded: any = jwt.verify(token, env.JWT_REFRESH_SECRET);
    const tokens = this.generateTokens({ userId: decoded.userId, email: decoded.email, role: decoded.role });
    return { accessToken: tokens.accessToken, newRefreshToken: tokens.refreshToken };
  }

  async getUserById(userId: string) {
    return User.findById(userId);
  }

  async changePassword(userId: string, data: any) {
    const { currentPassword, newPassword } = data;
    const user = await User.findById(userId).select('+passwordHash');
    if (!user) throw new Error('User not found');

    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch) throw new Error('Incorrect current password');

    user.passwordHash = await bcrypt.hash(newPassword, env.BCRYPT_SALT_ROUNDS);
    await user.save();
  }
}
