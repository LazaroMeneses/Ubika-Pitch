export type OrganizationRole = 'owner' | 'admin' | 'member' | 'viewer';

export const ROLE_LABELS: Record<OrganizationRole, string> = {
  owner: 'Owner',
  admin: 'Admin',
  member: 'Miembro',
  viewer: 'Lector',
};

export const ROLE_DESCRIPTIONS: Record<OrganizationRole, string> = {
  owner: 'Control total de la organización, miembros, roles, fuentes y eliminación.',
  admin: 'Administra organización, invita/gestiona miembros (excepto Owner) y modera contenido.',
  member: 'Sube documentos, consulta el asistente y gestiona proyectos, decisiones y procesos.',
  viewer: 'Acceso de solo lectura a la memoria empresarial y consultas al asistente.',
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
    capability: 'Consultar memoria, proyectos, decisiones y procesos de la organización',
    owner: true,
    admin: true,
    member: true,
    viewer: true,
  },
  {
    capability: 'Realizar consultas y crear hilos en UBIKA Assistant',
    owner: true,
    admin: true,
    member: true,
    viewer: true,
  },
  {
    capability: 'Subir documentos y crear/editar proyectos, decisiones y procesos',
    owner: true,
    admin: true,
    member: true,
    viewer: false,
  },
  {
    capability: 'Eliminar documentos de terceros y administrar fuentes conectadas',
    owner: true,
    admin: true,
    member: false,
    viewer: false,
  },
  {
    capability: 'Editar datos de la organización, invitar usuarios y gestionar roles',
    owner: true,
    admin: true,
    member: false,
    viewer: false,
  },
] as const;
