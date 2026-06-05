/**
 * Future endpoints:
 * GET /roles
 * POST /roles
 * PATCH /roles/:id/permissions
 */

export const permissionService = {
  async listRoles() {
    // const res = await fetch('/api/roles');
    // return res.json();
    return [];
  },

  async updateRolePermissions(roleId: string, permissions: any) {
    console.log(`Future PATCH /roles/${roleId}/permissions`, permissions);
    return { success: true };
  }
};
