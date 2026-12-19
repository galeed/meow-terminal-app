import type { OutLine } from "@/lib/shell";

export const DISTROS = ["ubuntu", "debian", "fedora", "arch", "redhat", "opensuse", "mint", "alpine"] as const;
export type DistroId = (typeof DISTROS)[number];

export function isDistro(id: string): id is DistroId {
  return (DISTROS as readonly string[]).includes(id);
}

export type Vfs = {
  cwd: string;
  home: string;
  entries: Record<string, { kind: "dir" } | { kind: "file"; text: string }>;
  env: Record<string, string>;
  pkgs: string[];
  history: string[];
};

type Profile = {
  id: DistroId;
  title: string;
  host: string;
  shell: string;
  os: string;
  pkgs: string[];
  files: Record<string, string>;
};

const PROFILES: Record<DistroId, Profile> = {
  ubuntu: {
    id: "ubuntu",
    title: "Ubuntu",
    host: "ubuntu",
    shell: "/bin/bash",
    os: 'NAME="Ubuntu"\nID=ubuntu\nID_LIKE=debian\nPRETTY_NAME="Ubuntu (práctica)"\n',
    pkgs: ["bash", "apt", "apt-get", "apt-cache", "dpkg", "snap", "ufw", "lsb_release", "add-apt-repository", "do-release-upgrade", "ubuntu-drivers", "aa-status", "pro", "systemctl", "journalctl"],
    files: { "/etc/lsb-release": 'DISTRIB_ID=Ubuntu\nDISTRIB_RELEASE=práctica\nDISTRIB_CODENAME=práctica\n' },
  },
  debian: {
    id: "debian",
    title: "Debian",
    host: "debian",
    shell: "/bin/bash",
    os: 'NAME="Debian GNU/Linux"\nID=debian\nPRETTY_NAME="Debian (práctica)"\n',
    pkgs: ["bash", "apt", "apt-get", "apt-cache", "dpkg", "tasksel", "aptitude", "reportbug", "lsb_release", "systemctl", "journalctl"],
    files: { "/etc/debian_version": "práctica/stable\n" },
  },
  fedora: {
    id: "fedora",
    title: "Fedora",
    host: "fedora",
    shell: "/bin/bash",
    os: 'NAME="Fedora Linux"\nID=fedora\nPRETTY_NAME="Fedora Linux (práctica)"\n',
    pkgs: ["bash", "dnf", "yum", "rpm", "getenforce", "setenforce", "flatpak", "rpm-ostree", "systemctl", "journalctl"],
    files: { "/etc/fedora-release": "Fedora Linux práctica\n" },
  },
  arch: {
    id: "arch",
    title: "Arch Linux",
    host: "arch",
    shell: "/bin/bash",
    os: 'NAME="Arch Linux"\nID=arch\nPRETTY_NAME="Arch Linux (práctica)"\n',
    pkgs: ["bash", "pacman", "makepkg", "pacman-key", "systemctl", "journalctl"],
    files: {},
  },
  redhat: {
    id: "redhat",
    title: "Red Hat Enterprise Linux",
    host: "rhel",
    shell: "/bin/bash",
    os: 'NAME="Red Hat Enterprise Linux"\nID=rhel\nPRETTY_NAME="RHEL (práctica)"\n',
    pkgs: ["bash", "dnf", "yum", "rpm", "subscription-manager", "podman", "getenforce", "setenforce", "systemctl", "journalctl"],
    files: { "/etc/redhat-release": "Red Hat Enterprise Linux práctica\n" },
  },
  opensuse: {
    id: "opensuse",
    title: "openSUSE",
    host: "opensuse",
    shell: "/bin/bash",
    os: 'NAME="openSUSE Tumbleweed"\nID=opensuse-tumbleweed\nPRETTY_NAME="openSUSE (práctica)"\n',
    pkgs: ["bash", "zypper", "yast", "snapper", "rpm", "systemctl", "journalctl"],
    files: {},
  },
  mint: {
    id: "mint",
    title: "Linux Mint",
    host: "mint",
    shell: "/bin/bash",
    os: 'NAME="Linux Mint"\nID=linuxmint\nID_LIKE=ubuntu\nPRETTY_NAME="Linux Mint (práctica)"\n',
    pkgs: ["bash", "apt", "apt-get", "apt-cache", "dpkg", "inxi", "timeshift", "mintupdate", "mintreport", "cinnamon", "lsb_release", "systemctl", "journalctl"],
    files: {},
  },
  alpine: {
    id: "alpine",
    title: "Alpine Linux",
    host: "alpine",
    shell: "/bin/sh",
    os: 'NAME="Alpine Linux"\nID=alpine\nPRETTY_NAME="Alpine Linux (práctica)"\n',
    pkgs: ["sh", "apk", "rc-service", "rc-update", "rc-status", "setup-desktop", "setup-alpine"],
    files: { "/etc/alpine-release": "práctica\n" },
  },
};

const SHARED = ["bash", "ls", "cat", "cp", "mv", "rm", "mkdir", "grep", "find", "ps", "ip", "ping", "curl", "ssh"];

const OWNED: Record<string, { homes: DistroId[]; hint: string }> = {
  apt: { homes: ["ubuntu", "debian", "mint"], hint: "apt es de Ubuntu, Debian y Mint." },
  "apt-get": { homes: ["ubuntu", "debian", "mint"], hint: "apt-get es de la familia Debian." },
  "apt-cache": { homes: ["ubuntu", "debian", "mint"], hint: "apt-cache es de la familia Debian." },
  "apt-file": { homes: ["debian", "ubuntu"], hint: "apt-file busca qué paquete trae un archivo. Es de Debian y Ubuntu." },
  dpkg: { homes: ["ubuntu", "debian", "mint"], hint: "dpkg es el bajo nivel de la familia Debian." },
  snap: { homes: ["ubuntu"], hint: "snap lo integra Ubuntu. Mint lo desactiva." },
  ufw: { homes: ["ubuntu"], hint: "ufw es el cortafuegos que Ubuntu documenta de serie." },
  lsb_release: { homes: ["ubuntu", "debian", "mint"], hint: "lsb_release vive en la familia Debian." },
  "add-apt-repository": { homes: ["ubuntu", "mint"], hint: "add-apt-repository es de Ubuntu y derivados." },
  "do-release-upgrade": { homes: ["ubuntu"], hint: "do-release-upgrade salta de versión en Ubuntu." },
  "ubuntu-drivers": { homes: ["ubuntu"], hint: "ubuntu-drivers solo existe en Ubuntu." },
  "aa-status": { homes: ["ubuntu"], hint: "aa-status mira AppArmor, el perfil de Ubuntu." },
  pro: { homes: ["ubuntu"], hint: "pro consulta Ubuntu Pro." },
  tasksel: { homes: ["debian"], hint: "tasksel instala conjuntos de software en Debian." },
  aptitude: { homes: ["debian"], hint: "aptitude es el frontal alternativo de Debian." },
  reportbug: { homes: ["debian"], hint: "reportbug abre un informe de fallo de Debian." },
  dnf: { homes: ["fedora", "redhat"], hint: "dnf es el gestor de Fedora y de RHEL." },
  yum: { homes: ["fedora", "redhat"], hint: "yum es el nombre viejo de dnf." },
  rpm: { homes: ["fedora", "redhat", "opensuse"], hint: "rpm es el formato de Fedora, RHEL y openSUSE." },
  getenforce: { homes: ["fedora", "redhat"], hint: "getenforce lee SELinux, en Fedora y RHEL." },
  setenforce: { homes: ["fedora", "redhat"], hint: "setenforce cambia SELinux hasta el reinicio." },
  flatpak: { homes: ["fedora"], hint: "en esta práctica flatpak está en la consola de Fedora." },
  "rpm-ostree": { homes: ["fedora"], hint: "rpm-ostree es de Silverblue y Kinoite." },
  pacman: { homes: ["arch"], hint: "pacman es el gestor de Arch." },
  makepkg: { homes: ["arch"], hint: "makepkg construye un paquete desde un PKGBUILD." },
  "pacman-key": { homes: ["arch"], hint: "pacman-key administra las firmas de Arch." },
  "subscription-manager": { homes: ["redhat"], hint: "subscription-manager es de RHEL." },
  podman: { homes: ["redhat", "fedora"], hint: "podman es el motor de contenedores de esta familia." },
  zypper: { homes: ["opensuse"], hint: "zypper es el gestor de openSUSE." },
  yast: { homes: ["opensuse"], hint: "yast administra openSUSE, también en texto." },
  snapper: { homes: ["opensuse"], hint: "snapper lista instantáneas. openSUSE lo trae de serie." },
  apk: { homes: ["alpine"], hint: "apk es el gestor de Alpine." },
  "rc-service": { homes: ["alpine"], hint: "rc-service es OpenRC, el init de Alpine." },
  "rc-update": { homes: ["alpine"], hint: "rc-update deja un servicio al arranque en OpenRC." },
  "rc-status": { homes: ["alpine"], hint: "rc-status es de OpenRC." },
  "setup-desktop": { homes: ["alpine"], hint: "setup-desktop instala un escritorio en Alpine." },
  "setup-alpine": { homes: ["alpine"], hint: "setup-alpine es el instalador de Alpine." },
  inxi: { homes: ["mint"], hint: "inxi viene de serie en Linux Mint." },
  timeshift: { homes: ["mint"], hint: "timeshift es el flujo de instantáneas de Mint." },
  mintupdate: { homes: ["mint"], hint: "mintupdate es el actualizador de Mint en terminal." },
  mintreport: { homes: ["mint"], hint: "mintreport es la herramienta de informes de Mint." },
  cinnamon: { homes: ["mint"], hint: "cinnamon es el escritorio de Linux Mint." },
  systemctl: { homes: ["ubuntu", "debian", "fedora", "arch", "redhat", "opensuse", "mint"], hint: "systemctl es systemd. Alpine usa OpenRC: rc-service." },
  journalctl: { homes: ["ubuntu", "debian", "fedora", "arch", "redhat", "opensuse", "mint"], hint: "journalctl lee el registro de systemd. Alpine no lo trae." },
};

const text = (value: string): OutLine => ({ tone: "text", text: value });
const dim = (value: string): OutLine => ({ tone: "dim", text: value });
const warn = (value: string): OutLine => ({ tone: "warn", text: value });
const heading = (value: string): OutLine => ({ tone: "title", text: value });

export function freshVfs(id: DistroId): Vfs {
  const profile = PROFILES[id];
  const home = "/home/meow";
  const entries: Vfs["entries"] = {
    "/": { kind: "dir" },
    "/home": { kind: "dir" },
    "/home/meow": { kind: "dir" },
    "/tmp": { kind: "dir" },
    "/etc": { kind: "dir" },
    "/usr": { kind: "dir" },
    "/usr/bin": { kind: "dir" },
    "/var": { kind: "dir" },
    "/var/log": { kind: "dir" },
    [`${home}/notas.txt`]: { kind: "file", text: "apuntes de práctica\n" },
    "/etc/hostname": { kind: "file", text: `${profile.host}\n` },
    "/etc/os-release": { kind: "file", text: profile.os },
    "/etc/passwd": { kind: "file", text: "root:x:0:0:root:/root:/bin/sh\nmeow:x:1000:1000:meow:/home/meow:" + profile.shell + "\n" },
    "/var/log/syslog": { kind: "file", text: "meow[1]: sesión de práctica, sin máquina real\n" },
  };
  for (const [path, body] of Object.entries(profile.files)) entries[path] = { kind: "file", text: body };
  return {
    cwd: home,
    home,
    entries,
    env: { USER: "meow", HOME: home, SHELL: profile.shell, PATH: "/usr/bin:/bin", EDITOR: "nano" },
    pkgs: [...profile.pkgs],
    history: [],
  };
}

export function bootLines(id: DistroId): OutLine[] {
  const profile = PROFILES[id];
  return [
    heading(`CONSOLA DE PRÁCTICA · ${profile.title}`),
    text("Emula el prompt y las órdenes de esta distro. No sale nada de la app."),
    dim("help · manual (volver al lector) · practica <otra>"),
    text(""),
  ];
}

export function practiceWhere(id: DistroId, vfs: Vfs): { host: string; path: string } {
  const cwd = vfs.cwd;
  const path = cwd === vfs.home ? "~" : cwd.startsWith(`${vfs.home}/`) ? `~${cwd.slice(vfs.home.length)}` : cwd;
  return { host: `meow@${PROFILES[id].host}`, path };
}

export type PracticeEffect = "clear" | "gui" | "manual" | { practice: DistroId };

export function runPractice(raw: string, id: DistroId, vfs: Vfs): { lines: OutLine[]; vfs: Vfs; effect?: PracticeEffect } {
  const trimmed = raw.trim();
  const next: Vfs = { ...vfs, history: [...vfs.history, trimmed] };
  if (!trimmed) return { lines: [], vfs: next };
  const chain = splitChain(trimmed);
  let current = next;
  let lines: OutLine[] = [];
  for (const piece of chain) {
    const ran = runPiece(piece.cmd, id, current);
    current = ran.vfs;
    lines = [...lines, ...ran.lines];
    if (ran.effect) return { lines, vfs: current, effect: ran.effect };
    const failed = ran.lines.some((line) => line.tone === "warn");
    if (piece.next === "&&" && failed) break;
    if (piece.next === "||" && !failed) break;
  }
  return { lines, vfs: current };
}

function runPiece(trimmed: string, id: DistroId, vfs: Vfs): { lines: OutLine[]; vfs: Vfs; effect?: PracticeEffect } {
  if (trimmed === "clear") return { lines: [], vfs, effect: "clear" };
  if (trimmed === "gui" || trimmed === "escritorio") return { lines: [], vfs, effect: "gui" };
  if (trimmed === "manual" || trimmed === "exit" || trimmed === "logout") return { lines: [], vfs, effect: "manual" };

  if (/^(?:practica|práctica|distro)$/i.test(trimmed)) {
    return { lines: [text("uso: practica ubuntu|debian|fedora|arch|redhat|opensuse|mint|alpine")], vfs };
  }
  const jump = /^(?:practica|práctica|distro)\s+(\S+)$/i.exec(trimmed);
  if (jump) {
    const name = jump[1].toLowerCase();
    if (!isDistro(name)) return { lines: [warn(`no hay consola para «${name}».`)], vfs };
    if (name === id) return { lines: [dim("ya estás en esa consola.")], vfs };
    return { lines: [], vfs, effect: { practice: name } };
  }

  const stages = splitPipes(trimmed);
  let stdin: string | null = null;
  let current = vfs;
  let lines: OutLine[] = [];
  for (const stage of stages) {
    const ran = execStage(stage, id, current, stdin);
    current = ran.vfs;
    lines = ran.lines;
    stdin = ran.stdout;
  }
  return { lines, vfs: current };
}

function execStage(raw: string, id: DistroId, vfs: Vfs, stdin: string | null): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const redir = splitRedir(raw);
  if (redir.op && !redir.target) return { lines: [warn("falta el archivo de redirección.")], vfs, stdout: "" };
  let cmd = redir.cmd;
  let sudo = false;
  if (/^sudo(\s|$)/.test(cmd)) {
    sudo = true;
    cmd = cmd.replace(/^sudo\s*/, "");
    if (!cmd || cmd === "-i" || cmd === "-s") {
      return { lines: [warn("aquí no hay sesión de root. antepone sudo a una orden concreta.")], vfs, stdout: "" };
    }
  }
  const args = splitArgs(cmd).map((token) => expand(token, vfs));
  const name = args[0] ?? "";
  if (!name) return { lines: [], vfs, stdout: "" };
  const ran = dispatch(name, args.slice(1), id, vfs, stdin, sudo);
  if (!redir.op || !redir.target) return ran;
  const body = ran.stdout.endsWith("\n") || !ran.stdout ? ran.stdout : `${ran.stdout}\n`;
  const path = resolvePath(vfs, redir.target);
  const prev = vfs.entries[path];
  const written = redir.op === ">>" && prev?.kind === "file" ? prev.text + body : body;
  return {
    lines: [...ran.lines.filter((line) => line.tone === "warn"), dim(`simulación: escrito en ${path}`)],
    vfs: { ...ran.vfs, entries: { ...ran.vfs.entries, [path]: { kind: "file", text: written } } },
    stdout: "",
  };
}

function dispatch(name: string, args: string[], id: DistroId, vfs: Vfs, stdin: string | null, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  if (name === "yast2") name = "yast";
  if (name === "snap" && id === "mint") {
    return { lines: [warn("snap no está en Mint: la distro lo desactiva. sigue con apt.")], vfs, stdout: "" };
  }
  if (name === "yay" || name === "paru") {
    const where = id === "arch" ? "Arch no lo trae instalado." : `no forma parte de ${PROFILES[id].title}.`;
    return { lines: [warn(`${name} es un helper del AUR. ${where}`)], vfs, stdout: "" };
  }
  const owned = OWNED[name];
  if (owned && !owned.homes.includes(id)) {
    return { lines: [warn(`bash: ${name}: orden no encontrada. ${owned.hint}`)], vfs, stdout: "" };
  }
  const shared = runShared(name, args, id, vfs, stdin);
  if (shared) return shared;
  const local = runLocal(name, args, id, vfs, sudo);
  if (local) return local;
  if (owned) return { lines: [warn(`${name}: falta un subcomando. escribe ${name} --help`)], vfs, stdout: "" };
  return { lines: [warn(`bash: ${name}: orden no encontrada. help lista lo que esta consola simula.`)], vfs, stdout: "" };
}

function runShared(name: string, args: string[], id: DistroId, vfs: Vfs, stdin: string | null): { lines: OutLine[]; vfs: Vfs; stdout: string } | null {
  if (name === "help" || name === "ayuda") return pack(helpLines(id), vfs);
  if (name === "pwd") return pack([text(vfs.cwd)], vfs);
  if (name === "whoami") return pack([text("meow")], vfs);
  if (name === "id") return pack([text("uid=1000(meow) gid=1000(meow) grupos=1000(meow)")], vfs);
  if (name === "hostname") return pack([text(PROFILES[id].host)], vfs);
  if (name === "uname") return pack([text(args.includes("-a") ? `Linux ${PROFILES[id].host} 6.x práctica x86_64 GNU/Linux` : "Linux")], vfs);
  if (name === "date") return pack([text(new Date().toLocaleString("es-MX", { hour12: false }))], vfs);
  if (name === "uptime") return pack([text(" 10:41 up 0 min, 1 user, load average: 0.00, 0.00, 0.00")], vfs);
  if (name === "free") {
    return pack([text("               total        used        free"), text("Mem:         2048Mi       512Mi      1400Mi")], vfs);
  }
  if (name === "df") {
    return pack(
      [text("S.ficheros  Tamaño  Usados  Disp  Uso% Montado"), text("/dev/vda1    20G     4.1G   15G   22% /")],
      vfs,
    );
  }
  if (name === "echo") return pack([text(args.join(" "))], vfs);
  if (name === "printf") return pack([text(args.join(" "))], vfs);
  if (name === "history") return pack(vfs.history.map((item, index) => text(`${String(index + 1).padStart(4)}  ${item}`)), vfs);
  if (name === "env" || name === "printenv") {
    const rows = Object.entries(vfs.env).map(([key, value]) => text(`${key}=${value}`));
    return pack(rows, vfs);
  }
  if (name === "export") {
    const pair = args[0] ?? "";
    const eq = pair.indexOf("=");
    if (eq <= 0) return pack([warn("uso: export NOMBRE=valor")], vfs);
    const key = pair.slice(0, eq);
    const value = pair.slice(eq + 1);
    return { lines: [], stdout: "", vfs: { ...vfs, env: { ...vfs.env, [key]: value } } };
  }
  if (name === "which" || name === "type") {
    const bin = args[0];
    if (!bin) return pack([warn(`uso: ${name} orden`)], vfs);
    const hit = resolveBin(bin, id, vfs);
    return pack([hit ? text(name === "type" ? `${bin} es ${hit}` : hit) : warn(`no está en el PATH de ${PROFILES[id].title}: ${bin}`)], vfs);
  }
  if (name === "ls") return ls(args, vfs, id);
  if (name === "cd") return cd(args, vfs);
  if (name === "cat") return cat(args, vfs, stdin);
  if (name === "mkdir") return mkdir(args, vfs);
  if (name === "touch") return touch(args, vfs);
  if (name === "rm") return rm(args, vfs);
  if (name === "cp" || name === "mv") return transfer(name, args, vfs);
  if (name === "head" || name === "tail") return sliceEnds(name, args, vfs, stdin);
  if (name === "wc") return wc(args, vfs, stdin);
  if (name === "grep") return grep(args, vfs, stdin);
  if (name === "find") return find(args, vfs);
  if (name === "ps") return pack([text("USER  PID  COMMAND"), text("meow    1  bash"), text("meow   42  " + (id === "alpine" ? "openrc" : "systemd")), text(`meow   77  ${PROFILES[id].pkgs[1] ?? "sh"}`)], vfs);
  if (name === "ip") return pack([text("1: lo  inet 127.0.0.1/8"), text("2: eth0  inet 10.0.0.21/24")], vfs);
  if (name === "ping") return pack([text("PING 1.1.1.1: 4 paquetes, tiempo 0 ms"), dim("simulación: no salió ningún paquete.")], vfs);
  if (name === "curl" || name === "wget") return pack([text("HTTP/1.1 200"), dim("simulación: no hubo red.")], vfs);
  if (name === "ssh" || name === "scp") return pack([warn(`${name} no abre una máquina real desde aquí.`)], vfs);
  if (name === "man") return pack([dim(args[0] ? `en el lector: man ${args[0]}. aquí no se pagina el manual del sistema.` : "uso: man orden")], vfs);
  if (name === "clear") return pack([], vfs);
  return null;
}

function runLocal(name: string, args: string[], id: DistroId, vfs: Vfs, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } | null {
  if (name === "apt" || name === "apt-get") return apt(name, args, vfs, sudo);
  if (name === "apt-cache") return pack([text(args[0] === "policy" ? "nginx:\n  Instalado: (ninguno)\n  Candidato: 1.24 (práctica)" : "uso: apt-cache policy paquete")], vfs);
  if (name === "apt-file") {
    if (args[0] === "search" && args[1]) return pack([text(`libssl3: /usr/lib/${args[1]}`), dim("simulación: el índice no se descargó.")], vfs);
    return pack([text("uso: apt-file search archivo")], vfs);
  }
  if (name === "dpkg") {
    if (args[0] === "-L" && args[1]) return pack([text(`/usr/bin/${args[1]}`), text(`/usr/share/doc/${args[1]}/copyright`)], vfs);
    if (args.includes("-l") || args[0] === "-l") return pack([text("ii  bash  práctica")], vfs);
    return pack([text("uso: dpkg -l | dpkg -L paquete")], vfs);
  }
  if (name === "snap") return snap(args, vfs, sudo);
  if (name === "ufw") return pack([text(args[0] === "status" ? "Estado: inactivo" : "uso: ufw status"), dim("simulación.")], vfs);
  if (name === "lsb_release") return pack([text(`Distributor ID: ${PROFILES[id].title}`), text("Release: práctica")], vfs);
  if (name === "add-apt-repository") return needSudo(sudo, [dim(`simulación: no se añadió el repositorio ${args[0] ?? ""}.`)] , vfs);
  if (name === "do-release-upgrade") return pack([text("No hay versión nueva que calcular en esta práctica.")], vfs);
  if (name === "ubuntu-drivers") return pack([text("No hay controladores adicionales en la máquina simulada.")], vfs);
  if (name === "aa-status") return pack([text("apparmor module is loaded."), text("0 profiles are in enforce mode. (práctica)")], vfs);
  if (name === "pro") return pack([text("Ubuntu Pro: esta consola no tiene suscripción.")], vfs);
  if (name === "tasksel") return pack([text("Se marcaría un escritorio. No se instaló nada."), dim("simulación.")], vfs);
  if (name === "aptitude") return pack([text("aptitude es el frontal de Debian. aquí solo confirma que existe.")], vfs);
  if (name === "reportbug") return pack([text("reportbug abriría un informe. no se envió.")], vfs);
  if (name === "dnf" || (name === "yum" && id !== "fedora")) return dnf(args, id, vfs, sudo);
  if (name === "yum") return pack([dim("yum avisa y llama a dnf."), ...dnf(args, id, vfs, sudo).lines], vfs);
  if (name === "rpm") {
    if (args[0] === "-qa" || args.includes("-qa")) return pack(vfs.pkgs.slice(0, 8).map((item) => text(`${item}-práctica`)), vfs);
    if (args.includes("-q") || args[0] === "-q") return pack([text(`${args.filter((item) => !item.startsWith("-")).at(-1) ?? "paquete"} no está instalado (práctica)`)], vfs);
    return pack([text("uso: rpm -q paquete | rpm -qa")], vfs);
  }
  if (name === "getenforce") return pack([text("Enforcing")], vfs);
  if (name === "setenforce") return pack([warn("setenforce 0 solo duraría hasta reiniciar. aquí no cambia nada.")], vfs);
  if (name === "flatpak") return pack([text(args[0] === "remotes" ? "" : "flatpak simulado. no se habló con Flathub.")], vfs);
  if (name === "rpm-ostree") return pack([text("rpm-ostree status"), text("State: idle"), dim("Silverblue/Kinoite. esta sesión es la Fedora clásica de práctica.")], vfs);
  if (name === "pacman") return pacman(args, vfs, sudo);
  if (name === "makepkg") return pack([warn("makepkg leería un PKGBUILD del directorio actual. no hay compilación.")], vfs);
  if (name === "pacman-key") return pack([dim("simulación: no se tocaron las llaves.")], vfs);
  if (name === "subscription-manager") return pack([text(args[0] === "status" ? "Estado general: Desconocido (sin suscripción en la práctica)" : "uso: subscription-manager status")], vfs);
  if (name === "podman") return pack([text(args[0] === "ps" ? "CONTAINER ID  IMAGE  STATUS" : "podman simulado. no hay motor en marcha.")], vfs);
  if (name === "zypper") return zypper(args, vfs, sudo);
  if (name === "yast") return pack([text("YaST (texto)"), text("Módulos: software, red, usuarios, cortafuegos"), dim("simulación: no se abrió la interfaz.")], vfs);
  if (name === "snapper") return pack([text(" # | Tipo   | Fecha"), text(" 0 | single | ahora"), dim("simulación: no hay Btrfs debajo.")], vfs);
  if (name === "apk") return apk(args, vfs, sudo);
  if (name === "rc-service") return pack([text(`${args[0] ?? "servicio"} ${args[1] ?? "status"}: simulado`)], vfs);
  if (name === "rc-update") return pack([dim(`simulación: rc-update ${args.join(" ") || "show"} no tocó el runlevel.`)], vfs);
  if (name === "rc-status") return pack([text("Runlevel: default"), text(" networking [ started ]")], vfs);
  if (name === "setup-desktop") return pack([text("Which desktop environment? ('gnome', 'plasma', 'xfce', 'mate', 'sway', 'lxqt' or 'none')"), dim("simulación: no se instaló un escritorio.")], vfs);
  if (name === "setup-alpine") return pack([text("setup-alpine es el instalador. esta sesión ya está dentro.")], vfs);
  if (name === "inxi") return pack([text("CPU: práctica"), text("Kernel: Linux"), text(`Distro: ${PROFILES[id].title}`)], vfs);
  if (name === "timeshift") return pack([text(args.includes("--list") ? "No hay instantáneas." : "timeshift simulado.")], vfs);
  if (name === "mintupdate" || name === "mintreport") return pack([dim(`${name} abriría la herramienta gráfica de Mint.`)], vfs);
  if (name === "cinnamon") return pack([text(args.includes("--version") ? "Cinnamon práctica" : "cinnamon es el escritorio, no una orden de paquetes.")], vfs);
  if (name === "systemctl") return systemctl(args, sudo, vfs);
  if (name === "journalctl") return pack([text("meow[1]: sesión de práctica"), dim("simulación: no hay journal del núcleo.")], vfs);
  return null;
}

function apt(name: string, args: string[], vfs: Vfs, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const sub = args[0] ?? "";
  if (sub === "update" || sub === "search" || sub === "show" || sub === "policy") {
    const lines = sub === "update"
      ? [text("Leyendo lista de paquetes... Hecho"), dim("simulación: no se contactó ningún servidor.")]
      : [text(args[1] ? `${args[1]}: candidato de práctica` : `uso: ${name} ${sub} paquete`)];
    return pack(lines, vfs);
  }
  if (!["install", "remove", "upgrade", "full-upgrade", "autoremove"].includes(sub)) {
    return pack([text(`uso: ${name} update|upgrade|full-upgrade|install|remove|search|show|autoremove`)], vfs);
  }
  if (!sudo) return pack([warn("hay que ser root: sudo " + name + " " + args.join(" "))], vfs);
  if (sub === "install" && args[1]) {
    const pkgs = args.slice(1).filter((item) => !item.startsWith("-"));
    const vfsNext = { ...vfs, pkgs: [...new Set([...vfs.pkgs, ...pkgs])] };
    return pack([text(`Instalados (simulación): ${pkgs.join(", ")}`), dim("no se descargó ningún paquete.")], vfsNext);
  }
  return pack([text(`${name} ${sub}: nada que hacer.`), dim("simulación.")], vfs);
}

function dnf(args: string[], id: DistroId, vfs: Vfs, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const sub = args[0] ?? "";
  if (sub === "search" || sub === "info") return pack([text(args[1] ? `Coincidencia: ${args[1]} (práctica)` : "uso: dnf search nombre")], vfs);
  if (sub === "group") {
    if (args[1] === "install") {
      if (!sudo) return pack([warn("hay que ser root: sudo dnf group install …")], vfs);
      return pack([text(`Grupo marcado: ${args.slice(2).join(" ") || "entorno"}`), dim("simulación: no se instaló un escritorio.")], vfs);
    }
    return pack([text("Entornos: Workstation, KDE Plasma, Xfce")], vfs);
  }
  if (!["install", "remove", "upgrade", "update", "system-upgrade"].includes(sub)) {
    return pack([text("uso: dnf upgrade|install|remove|search|info|group")], vfs);
  }
  if (!sudo) return pack([warn("hay que ser root: sudo dnf " + args.join(" "))], vfs);
  if (sub === "install" && args[1]) {
    const pkgs = args.slice(1).filter((item) => !item.startsWith("-"));
    return pack([text(`Instalado (simulación, ${PROFILES[id].title}): ${pkgs.join(", ")}`)], { ...vfs, pkgs: [...new Set([...vfs.pkgs, ...pkgs])] });
  }
  return pack([text("Dependencias resueltas. Nada que hacer."), dim("simulación.")], vfs);
}

function pacman(args: string[], vfs: Vfs, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const flag = args[0] ?? "";
  if (flag.startsWith("-Ss") || flag === "-Ss") return pack([text(`extra/${args[1] ?? "paquete"} práctica`)], vfs);
  if (flag === "-Qi" || flag.startsWith("-Qi")) {
    const pkg = args[1] ?? "bash";
    return pack([text(`Nombre            : ${pkg}`), text("Versión           : práctica"), text("Descripción       : ficha simulada")], vfs);
  }
  if (flag === "-F" || flag.startsWith("-F")) {
    return pack([text(`extra/glibc ${args[1] ?? "archivo"}`), dim("simulación: el índice de archivos no se sincronizó.")], vfs);
  }
  if (flag.startsWith("-Q")) return pack(vfs.pkgs.filter((item) => ["firefox", "htop", "vim", "git"].includes(item) || item === args[1]).map((item) => text(item)).concat(vfs.pkgs.includes("firefox") ? [] : [dim("nada instalado por ti todavía.")]), vfs);
  if (flag === "-Syu" || flag === "-S" || flag === "-Rns" || flag === "-Sy") {
    if (flag === "-Sy") return pack([warn("pacman -Sy sin -u deja las bases por delante de los paquetes. el gesto normal es pacman -Syu.")], vfs);
    if (!sudo) return pack([warn("hay que ser root: sudo pacman " + args.join(" "))], vfs);
    if (flag === "-S" && args[1]) {
      const pkgs = args.slice(1);
      return pack([text(`instalando ${pkgs.join(" ")} (simulación)`), dim("no hubo descarga.")], { ...vfs, pkgs: [...new Set([...vfs.pkgs, ...pkgs])] });
    }
    return pack([text("no hay nada que hacer"), dim("simulación: el sistema no se actualizó.")], vfs);
  }
  return pack([text("uso: pacman -Syu | -S paquete | -Ss texto | -Rns paquete | -Qe")], vfs);
}

function zypper(args: string[], vfs: Vfs, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const sub = args[0] ?? "";
  if (sub === "search" || sub === "se" || sub === "lr") {
    return pack([text(sub === "lr" ? "1 | repo-oss | práctica" : `S | Nombre | ${args[1] ?? ""}`)], vfs);
  }
  if (sub === "ar" || sub === "addrepo") {
    if (!sudo) return pack([warn("hay que ser root: sudo zypper ar URL alias")], vfs);
    return pack([dim(`simulación: no se añadió el repositorio ${args[1] ?? ""}.`)], vfs);
  }
  if (sub === "patch") {
    if (!sudo) return pack([warn("hay que ser root: sudo zypper patch")], vfs);
    return pack([text("No hay parches pendientes."), dim("simulación.")], vfs);
  }
  if (!["refresh", "ref", "update", "up", "dup", "install", "in", "remove", "rm"].includes(sub)) {
    return pack([text("uso: zypper refresh|update|dup|install|search|lr")], vfs);
  }
  if (!sudo) return pack([warn("hay que ser root: sudo zypper " + args.join(" "))], vfs);
  if ((sub === "install" || sub === "in") && args[1]) {
    return pack([text(`Instalando ${args[1]} (simulación)`)], { ...vfs, pkgs: [...new Set([...vfs.pkgs, args[1]])] });
  }
  if (sub === "dup") return pack([text("zypper dup mueve Tumbleweed de instantánea."), dim("simulación: Leap usaría zypper update.")], vfs);
  return pack([text("Hecho. Nada que hacer."), dim("simulación.")], vfs);
}

function apk(args: string[], vfs: Vfs, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const sub = args[0] ?? "";
  if (sub === "search" || sub === "info" || sub === "policy") return pack([text(args[1] ? `${args[1]} está en community (práctica)` : "uso: apk search nombre")], vfs);
  if (!["update", "upgrade", "add", "del"].includes(sub)) return pack([text("uso: apk update|upgrade|add|del|search")], vfs);
  if (!sudo && sub !== "search") return pack([warn("en Alpine esto suele ser root: apk " + args.join(" "))], vfs);
  if (sub === "add" && args[1]) return pack([text(`OK: ${args[1]} (simulación)`)], { ...vfs, pkgs: [...new Set([...vfs.pkgs, args[1]])] });
  return pack([text("OK: práctica"), dim("simulación: no hubo red.")], vfs);
}

function snap(args: string[], vfs: Vfs, sudo: boolean): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const sub = args[0] ?? "list";
  if (sub === "list" || sub === "find") return pack([text(sub === "list" ? "Nombre  Versión  Rev  Seguimiento" : `Nombre: ${args[1] ?? ""}`)], vfs);
  if (sub === "install" || sub === "refresh" || sub === "remove") {
    if (!sudo) return pack([warn("sudo snap " + args.join(" "))], vfs);
    return pack([dim("simulación: el canal de Snap no se tocó.")], vfs);
  }
  return pack([text("uso: snap list|find|install|refresh|remove")], vfs);
}

function systemctl(args: string[], sudo: boolean, vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const sub = args[0] ?? "status";
  if (["start", "stop", "restart", "enable", "disable"].includes(sub) && !sudo) {
    return pack([warn(`sudo systemctl ${args.join(" ")}`)], vfs);
  }
  if (sub === "status") return pack([text(`● ${args[1] ?? "sistema"}`), text("Active: active (running)"), dim("simulación.")], vfs);
  return pack([dim(`simulación: systemctl ${args.join(" ")} no cambió el arranque.`)], vfs);
}

function helpLines(id: DistroId): OutLine[] {
  const own = Object.entries(OWNED)
    .filter(([, info]) => info.homes.includes(id))
    .map(([cmd]) => cmd)
    .sort();
  return [
    heading(`órdenes simuladas · ${PROFILES[id].title}`),
    text("comunes: ls cd pwd cat echo mkdir touch cp mv rm grep head tail wc find ps ip ping"),
    text("propias: " + own.join(" ")),
    dim("lo que sea de otra distro responde «orden no encontrada» y dice cuál la usa."),
    dim("manual o exit vuelven al lector. practica <distro> cambia de consola."),
  ];
}

function ls(args: string[], vfs: Vfs, id: DistroId): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const long = args.some((arg) => arg.startsWith("-") && arg.includes("l"));
  const target = args.filter((arg) => !arg.startsWith("-")).at(-1);
  const dir = target ? resolvePath(vfs, target) : vfs.cwd;
  const node = vfs.entries[dir];
  if (!node) return pack([warn(`ls: no se puede acceder a '${target ?? dir}': No existe`)], vfs);
  if (node.kind === "file") return pack([text(target ?? dir)], vfs);
  const names = dir === "/usr/bin" ? [...new Set([...SHARED, ...vfs.pkgs])].sort() : children(vfs, dir);
  const selinux = args.some((arg) => arg.startsWith("-") && arg.includes("Z"));
  const context = id === "fedora" || id === "redhat" ? "system_u:object_r:etc_t:s0" : null;
  if (!long && !selinux) return pack([text(names.join("  ") || "")], vfs);
  return pack(names.map((item) => {
    const path = dir === "/" ? `/${item}` : `${dir}/${item}`;
    const kind = vfs.entries[path]?.kind ?? (dir === "/usr/bin" ? "file" : "file");
    const mode = kind === "dir" ? "drwxr-xr-x" : "-rw-r--r--";
    const extra = selinux ? `  ${context ?? "sin SELinux"}` : "";
    return text(long || selinux ? `${mode}${extra}  meow meow  ${item}` : item);
  }), vfs);
}

function cd(args: string[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const raw = args[0] ?? "~";
  const path = raw === "-" ? vfs.home : resolvePath(vfs, raw);
  const node = vfs.entries[path];
  if (!node || node.kind !== "dir") return pack([warn(`bash: cd: ${raw}: No existe el directorio`)], vfs);
  return { lines: [], stdout: "", vfs: { ...vfs, cwd: path } };
}

function cat(args: string[], vfs: Vfs, stdin: string | null): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  if (args.length === 0) return pack(stdin ? stdin.split("\n").map((line) => text(line)) : [warn("uso: cat archivo")], vfs);
  const lines: OutLine[] = [];
  for (const arg of args) {
    const path = resolvePath(vfs, arg);
    const node = vfs.entries[path];
    if (!node) lines.push(warn(`cat: ${arg}: No existe el fichero`));
    else if (node.kind === "dir") lines.push(warn(`cat: ${arg}: Es un directorio`));
    else node.text.split("\n").forEach((line) => lines.push(text(line)));
  }
  return pack(lines, vfs);
}

function mkdir(args: string[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const parents = args.includes("-p");
  const name = args.filter((arg) => !arg.startsWith("-")).at(-1);
  if (!name) return pack([warn("uso: mkdir directorio")], vfs);
  const path = resolvePath(vfs, name);
  const entries = { ...vfs.entries, [path]: { kind: "dir" as const } };
  if (parents) {
    const bits = path.split("/").filter(Boolean);
    let acc = "";
    for (const bit of bits) {
      acc += `/${bit}`;
      entries[acc] = entries[acc] ?? { kind: "dir" };
    }
  }
  return { lines: [], stdout: "", vfs: { ...vfs, entries } };
}

function touch(args: string[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const name = args[0];
  if (!name) return pack([warn("uso: touch archivo")], vfs);
  const path = resolvePath(vfs, name);
  if (vfs.entries[path]) return { lines: [], stdout: "", vfs };
  return { lines: [], stdout: "", vfs: { ...vfs, entries: { ...vfs.entries, [path]: { kind: "file", text: "" } } } };
}

function rm(args: string[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const recursive = args.some((arg) => arg === "-r" || arg === "-rf" || arg === "-fr");
  const name = args.filter((arg) => !arg.startsWith("-")).at(-1);
  if (!name) return pack([warn("uso: rm archivo")], vfs);
  const path = resolvePath(vfs, name);
  if (path === "/" || path === vfs.home) return pack([warn("no borro la raíz ni tu casa, ni en una simulación.")], vfs);
  const node = vfs.entries[path];
  if (!node) return pack([warn(`rm: no se puede borrar '${name}': No existe`)], vfs);
  if (node.kind === "dir" && !recursive) return pack([warn(`rm: no se puede borrar '${name}': Es un directorio`)], vfs);
  const entries = { ...vfs.entries };
  for (const key of Object.keys(entries)) {
    if (key === path || key.startsWith(`${path}/`)) delete entries[key];
  }
  return { lines: [dim("simulación: borrado solo dentro de esta consola.")], stdout: "", vfs: { ...vfs, entries } };
}

function transfer(kind: "cp" | "mv", args: string[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const names = args.filter((arg) => !arg.startsWith("-"));
  const [from, to] = names;
  if (!from || !to) return pack([warn(`uso: ${kind} origen destino`)], vfs);
  const src = resolvePath(vfs, from);
  const dest = resolvePath(vfs, to);
  const node = vfs.entries[src];
  if (!node || node.kind !== "file") return pack([warn(`${kind}: no se puede acceder a '${from}'`)], vfs);
  const entries = { ...vfs.entries, [dest]: { kind: "file" as const, text: node.text } };
  if (kind === "mv") delete entries[src];
  return { lines: [], stdout: "", vfs: { ...vfs, entries } };
}

function sliceEnds(kind: "head" | "tail", args: string[], vfs: Vfs, stdin: string | null): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const nFlag = args.indexOf("-n");
  const count = nFlag >= 0 ? Number(args[nFlag + 1] ?? "10") : 10;
  const file = args.filter((arg) => !arg.startsWith("-") && arg !== args[nFlag + 1]).at(-1);
  const body = file ? readFile(vfs, file) : stdin;
  if (body == null) return pack([warn(`uso: ${kind} [-n N] archivo`)], vfs);
  const rows = body.split("\n");
  const cut = kind === "head" ? rows.slice(0, count) : rows.slice(-count);
  return pack(cut.map((line) => text(line)), vfs);
}

function wc(args: string[], vfs: Vfs, stdin: string | null): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const file = args.filter((arg) => !arg.startsWith("-")).at(-1);
  const body = file ? readFile(vfs, file) : stdin;
  if (body == null) return pack([warn("uso: wc -l archivo")], vfs);
  const lines = body.split("\n").filter((line, index, all) => line !== "" || index < all.length - 1).length;
  return pack([text(`${lines} ${file ?? ""}`.trim())], vfs);
}

function grep(args: string[], vfs: Vfs, stdin: string | null): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const flags = args.filter((arg) => arg.startsWith("-"));
  const rest = args.filter((arg) => !arg.startsWith("-"));
  const pattern = rest[0];
  if (!pattern) return pack([warn("uso: grep [-i] [-n] [-v] patron [archivo]")], vfs);
  const file = rest[1];
  const body = file ? readFile(vfs, file) : stdin;
  if (body == null) return pack([warn("grep: falta archivo o entrada.")], vfs);
  const sensitive = !flags.some((flag) => flag.includes("i"));
  const invert = flags.some((flag) => flag.includes("v"));
  const numbers = flags.some((flag) => flag.includes("n"));
  const needle = sensitive ? pattern : pattern.toLowerCase();
  const hits = body.split("\n").flatMap((line, index) => {
    const hay = sensitive ? line : line.toLowerCase();
    const match = hay.includes(needle);
    if (match === invert) return [];
    return [text(numbers ? `${index + 1}:${line}` : line)];
  });
  return pack(hits.length ? hits : [dim("sin coincidencias")], vfs);
}

function find(args: string[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  const nameFlag = args.indexOf("-name");
  const pattern = nameFlag >= 0 ? args[nameFlag + 1]?.replaceAll("*", "") ?? "" : "";
  const hits = Object.keys(vfs.entries).filter((path) => !pattern || path.includes(pattern));
  return pack(hits.slice(0, 30).map((path) => text(path)), vfs);
}

function readFile(vfs: Vfs, raw: string): string | null {
  const node = vfs.entries[resolvePath(vfs, raw)];
  return node?.kind === "file" ? node.text : null;
}

function resolveBin(bin: string, id: DistroId, vfs: Vfs): string | null {
  if (SHARED.includes(bin) || vfs.pkgs.includes(bin) || OWNED[bin]?.homes.includes(id)) return `/usr/bin/${bin}`;
  return null;
}

function children(vfs: Vfs, dir: string): string[] {
  const prefix = dir === "/" ? "/" : `${dir}/`;
  const names = new Set<string>();
  for (const key of Object.keys(vfs.entries)) {
    if (!key.startsWith(prefix) || key === dir) continue;
    const rest = key.slice(prefix.length);
    if (!rest || rest.includes("/")) continue;
    names.add(rest);
  }
  return [...names].sort();
}

function resolvePath(vfs: Vfs, input: string): string {
  const expanded = input === "~" || input.startsWith("~/") ? vfs.home + input.slice(1) : input;
  const absolute = expanded.startsWith("/") ? expanded : `${vfs.cwd}/${expanded}`;
  const stack: string[] = [];
  for (const part of absolute.split("/")) {
    if (!part || part === ".") continue;
    if (part === "..") stack.pop();
    else stack.push(part);
  }
  return `/${stack.join("/")}`;
}

function needSudo(sudo: boolean, lines: OutLine[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  if (!sudo) return pack([warn("hace falta sudo.")], vfs);
  return pack(lines, vfs);
}

function pack(lines: OutLine[], vfs: Vfs): { lines: OutLine[]; vfs: Vfs; stdout: string } {
  return { lines, vfs, stdout: lines.filter((line) => line.tone === "text").map((line) => line.text).join("\n") };
}

function splitChain(raw: string): { cmd: string; next: "&&" | "||" | ";" | null }[] {
  const parts: { cmd: string; next: "&&" | "||" | ";" | null }[] = [];
  let cur = "";
  let quote: string | null = null;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (quote) {
      if (ch === quote) quote = null;
      cur += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
      continue;
    }
    const two = raw.slice(i, i + 2);
    if (two === "&&" || two === "||") {
      if (cur.trim()) parts.push({ cmd: cur.trim(), next: two });
      cur = "";
      i += 1;
      continue;
    }
    if (ch === ";") {
      if (cur.trim()) parts.push({ cmd: cur.trim(), next: ";" });
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) parts.push({ cmd: cur.trim(), next: null });
  return parts.length ? parts : [{ cmd: raw, next: null }];
}

function splitPipes(raw: string): string[] {
  const out: string[] = [];
  let cur = "";
  let quote: string | null = null;
  for (const ch of raw) {
    if (quote) {
      if (ch === quote) quote = null;
      cur += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === "|") {
      out.push(cur.trim());
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out.length ? out : [raw];
}

function splitRedir(raw: string): { cmd: string; op: ">" | ">>" | null; target: string | null } {
  let quote: string | null = null;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    if (ch === ">") {
      const op = raw[i + 1] === ">" ? ">>" : ">";
      return { cmd: raw.slice(0, i).trim(), op, target: raw.slice(i + op.length).trim() || null };
    }
  }
  return { cmd: raw.trim(), op: null, target: null };
}

function splitArgs(raw: string): string[] {
  const out: string[] = [];
  let cur = "";
  let quote: string | null = null;
  for (const ch of raw) {
    if (quote) {
      if (ch === quote) {
        quote = null;
        continue;
      }
      cur += ch;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      continue;
    }
    if (/\s/.test(ch)) {
      if (cur) out.push(cur);
      cur = "";
      continue;
    }
    cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}

function expand(token: string, vfs: Vfs): string {
  return token.replace(/\$\{([^}]+)\}|\$([A-Za-z_][A-Za-z0-9_]*)/g, (_, braced: string, plain: string) => vfs.env[braced || plain] ?? "").replace(/^~(?=\/|$)/, vfs.home);
}
