import React from 'react';
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';

interface ProfileEditorProps {
  initialData?: any;
  onSave?: (data: any) => void;
  onCancel?: () => void;
}

export const ProfileEditor: React.FC<ProfileEditorProps> = ({ initialData, onSave, onCancel }) => {
  return (
    <form className="space-y-6 max-w-2xl" onSubmit={(e) => { e.preventDefault(); onSave?.({}); }}>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
          <Input defaultValue={initialData?.firstName} className="w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
          <Input defaultValue={initialData?.lastName} className="w-full" />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Headline / Bio</label>
        <textarea 
          className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 min-h-[100px] p-3 border"
          placeholder="Tell us about yourself..."
          defaultValue={initialData?.bio}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Current Role</label>
        <Input defaultValue={initialData?.currentRole} className="w-full" />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Target Role</label>
        <Input defaultValue={initialData?.targetRole} className="w-full" />
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <Button variant="outline" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit" className="bg-indigo-600 text-white hover:bg-indigo-700">Save Changes</Button>
      </div>
    </form>
  );
};
