export const permissionsMap: Record<string, number> = {
  user_management: 1,
  task_management: 2,
  role_management: 4,
  all: 99
};

// Fixed: Proper string transformation
export const formatPermissionName = (permissionKey: string): string => {
  return permissionKey
    .split('_')
    .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

export const getFormattedPermissionName = (code: number): string | undefined => {
  const key = Object.keys(permissionsMap).find((k: string) => permissionsMap[k] === code);
  return key ? formatPermissionName(key) : undefined;
};

export const getPermissionsByCode = (codes: number[]): string[] => {
  return codes
    .filter((code: number) => code !== permissionsMap.all)
    .map((code: number) => getFormattedPermissionName(code))
    .filter((name: string | undefined): name is string => name !== undefined);
};
