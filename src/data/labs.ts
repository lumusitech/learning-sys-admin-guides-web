export interface LabPack {
  id: string;
  file: string;
  title: string;
  size: string;
  note: string;
  requires: string[];
}

export const LABS_RELEASE = 'labs-v1';

export const LAB_PACKS: Record<string, LabPack> = {
  'labs/boot-recovery': {
    id: 'boot-recovery',
    file: 'boot-recovery.zip',
    title: 'Boot recovery con QEMU',
    size: 'scripts pequeños',
    note: 'La imagen Debian (~400 MB) se descarga al ejecutar setup.sh.',
    requires: ['QEMU', 'expect', 'nc', 'curl'],
  },
  'labs/databases': {
    id: 'databases',
    file: 'databases.zip',
    title: 'PostgreSQL, MySQL, Redis y MongoDB',
    size: 'scripts y compose',
    note: 'Las imágenes Docker se descargan al ejecutar setup.sh.',
    requires: ['Docker', 'Compose'],
  },
  'labs/kubernetes': {
    id: 'kubernetes',
    file: 'kubernetes.zip',
    title: 'Kubernetes con kind',
    size: 'manifiestos y scripts',
    note: 'Requiere kind, kubectl y Docker.',
    requires: ['Docker', 'kind', 'kubectl'],
  },
  'labs/identity-access': {
    id: 'identity-access',
    file: 'identity-access.zip',
    title: 'Identidad, SSH, sudo y PAM',
    size: 'Dockerfile y scripts',
    note: 'La imagen se construye localmente con docker compose.',
    requires: ['Docker', 'Compose', 'ssh'],
  },
  'labs/time': {
    id: 'time',
    file: 'time.zip',
    title: 'NTP, chrony y zona horaria',
    size: 'compose y scripts',
    note: 'Los contenedores se construyen o descargan al ejecutar setup.sh.',
    requires: ['Docker', 'Compose'],
  },
  'labs/iac': {
    id: 'iac',
    file: 'iac.zip',
    title: 'Terraform con provider Docker',
    size: 'configuración Terraform',
    note: 'El provider (~63 MB) se descarga con terraform init.',
    requires: ['Docker', 'Terraform'],
  },
  'labs/email': {
    id: 'email',
    file: 'email.zip',
    title: 'Postfix y Dovecot',
    size: 'Dockerfile y scripts',
    note: 'La imagen se construye localmente; requiere curl para las pruebas.',
    requires: ['Docker', 'Compose', 'curl'],
  },
  'labs/capstone': {
    id: 'capstone',
    file: 'capstone.zip',
    title: 'Capstone de guardia',
    size: 'todos los labs',
    note: 'Incluye los scripts de todos los labs; kind es opcional.',
    requires: ['Docker', 'Terraform', 'kind (opcional)'],
  },
};

export function labPack(id: string): LabPack | undefined {
  return LAB_PACKS[id];
}
