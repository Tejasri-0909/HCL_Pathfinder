export class PrerequisiteGraph {
  /**
   * Check for cycles using DFS on course prerequisite graph.
   */
  validateDAG(courses: any[]): boolean {
    const graph = new Map<string, string[]>();
    for (const course of courses) {
      const id = course._id?.toString() || course.id?.toString();
      const prereqCourses = (course.prerequisites || [])
        .map((p: any) => p.courseId?.toString() || p.skillId?.toString())
        .concat((course.prerequisiteCourses || []).map((id: any) => id.toString()))
        .filter(Boolean);
      graph.set(id, prereqCourses);
    }

    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const hasCycle = (nodeId: string): boolean => {
      if (recursionStack.has(nodeId)) return true;
      if (visited.has(nodeId)) return false;

      visited.add(nodeId);
      recursionStack.add(nodeId);

      const neighbors = graph.get(nodeId) || [];
      for (const neighbor of neighbors) {
        if (hasCycle(neighbor)) return true;
      }

      recursionStack.delete(nodeId);
      return false;
    };

    for (const [nodeId] of graph) {
      if (hasCycle(nodeId)) return false;
    }

    return true;
  }

  /**
   * Topological sort (Kahn's algorithm / DFS) ensuring prerequisites always precede target courses.
   */
  topologicalSort(courseIds: string[], courses: any[]): string[] {
    const courseMap = new Map<string, any>();
    courses.forEach(c => {
      const id = c._id?.toString() || c.id?.toString();
      if (id) courseMap.set(id, c);
    });

    const inDegree = new Map<string, number>();
    const adj = new Map<string, string[]>();

    courseIds.forEach(id => {
      inDegree.set(id, 0);
      adj.set(id, []);
    });

    courseIds.forEach(id => {
      const course = courseMap.get(id);
      if (!course) return;

      const reqCourseIds = (course.prerequisiteCourses || []).map((pId: any) => pId.toString());
      (course.prerequisites || []).forEach((p: any) => {
        if (p.courseId) reqCourseIds.push(p.courseId.toString());
      });

      reqCourseIds.forEach((reqId: string) => {
        if (courseIds.includes(reqId) && reqId !== id) {
          adj.get(reqId)?.push(id);
          inDegree.set(id, (inDegree.get(id) || 0) + 1);
        }
      });
    });

    const queue: string[] = [];
    inDegree.forEach((degree, id) => {
      if (degree === 0) queue.push(id);
    });

    const order: string[] = [];
    while (queue.length > 0) {
      const u = queue.shift()!;
      order.push(u);

      const neighbors = adj.get(u) || [];
      for (const v of neighbors) {
        inDegree.set(v, (inDegree.get(v) || 0) - 1);
        if (inDegree.get(v) === 0) {
          queue.push(v);
        }
      }
    }

    // Safe fallback if cycle exists: append any unadded course IDs
    if (order.length < courseIds.length) {
      const missing = courseIds.filter(id => !order.includes(id));
      return [...order, ...missing];
    }

    return order;
  }

  /**
   * Determines if a candidate course is unlocked based on completed course IDs and skill proficiency maps.
   */
  isCourseUnlocked(course: any, completedCourseIds: Set<string>, currentSkillsMap: Map<string, number>): boolean {
    // 1. Course ID Prerequisites
    const reqCourseIds = (course.prerequisiteCourses || []).map((pId: any) => pId.toString());
    (course.prerequisites || []).forEach((p: any) => {
      if (p.courseId) reqCourseIds.push(p.courseId.toString());
    });

    const coursePrereqsMet = reqCourseIds.every((reqId: string) => completedCourseIds.has(reqId));
    if (!coursePrereqsMet) return false;

    // 2. Skill Prerequisites
    const skillPrereqs = (course.prerequisites || []).filter((p: any) => p.skillId && p.minimumLevel);
    const skillPrereqsMet = skillPrereqs.every((p: any) => {
      const userLevel = currentSkillsMap.get(p.skillId.toString()) || 0;
      return userLevel >= p.minimumLevel;
    });

    return skillPrereqsMet;
  }
}

export const prerequisiteGraph = new PrerequisiteGraph();
