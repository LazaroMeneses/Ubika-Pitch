export type OrganizationRole = 'owner' | 'admin' | 'member' | 'viewer';

export const ROLE_LABELS: Record<OrganizationRole, string> = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Miembro',
  viewer: 'Lector',
};

export const ROLE_DESCRIPTIONS: Record<OrganizationRole, string> = {
  owner: 'Control total de la organización, miembros, roles, fuentes y confirmaciones de borrado.',
  admin: 'Administra organización, invita/gestiona miembros (excepto Owner) y confirma eliminaciones.',
  member: 'Sube documentos, guarda reportes en Memory y crea/edita proyectos, decisiones y procesos.',
  viewer: 'Solo lectura: consulta la memoria empresarial y genera reportes sin modificar registros.',
};

export interface RolePermissionRow {
  capability: string;
  owner: boolean;
  admin: boolean;
  member: boolean;
  viewer: boolean;
}

export const ROLE_PERMISSION_MATRIX: readonly RolePermissionRow[] = [
  {
    capability: 'Consultar memoria, proyectos, decisiones, procesos y generar reportes ejecutivos',
    owner: true,
    admin: true,
    member: true,
    viewer: true,
  },
  {
    capability: 'Subir documentos (PDF/DOCX/TXT/MD) y guardar reportes directamente en Memory',
    owner: true,
    admin: true,
    member: true,
    viewer: false,
  },
  {
    capability: 'Crear/editar proyectos, decisiones y procesos (manual o vía UBIKA Assistant)',
    owner: true,
    admin: true,
    member: true,
    viewer: false,
  },
  {
    capability: 'Eliminar registros (con confirmación explícita en UI) y administrar fuentes conectadas',
    owner: true,
    admin: true,
    member: false,
    viewer: false,
  },
  {
    capability: 'Editar datos de la organización, invitar usuarios y gestionar roles RBAC',
    owner: true,
    admin: true,
    member: false,
    viewer: false,
  },
] as const;
