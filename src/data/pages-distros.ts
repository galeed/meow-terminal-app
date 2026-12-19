import type { ManualPage } from "./types";

export const distroPages: ManualPage[] = [
  {
    id: "ubuntu",
    title: "Ubuntu",
    name: "UBUNTU",
    section: "7",
    group: "distros",
    blurb: "La distribución de Canonical, basada en Debian. Escritorio GNOME con identidad propia y el archivo de ayuda más grande.",
    related: ["debian", "mint", "paquetes", "graficos"],
    blocks: [
      {
        kind: "p",
        text: "Ubuntu publica dos versiones al año, en abril y octubre. Las de abril de año par son LTS: soporte largo, cinco años en el escritorio estándar. El resto se sostiene nueve meses. Para una máquina de todos los días, la LTS es la decisión aburrida y correcta.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Base", v: "Debian. No es Debian: los repositorios y el calendario son de Canonical." },
          { k: "Paquetes", v: "apt y dpkg. Snap viene integrado y Canonical lo empuja." },
          { k: "Escritorio", v: "GNOME con tema Yaru y un dock. No es el GNOME tal cual de Fedora." },
          { k: "Sesión", v: "Wayland por defecto en equipos compatibles. X11 sigue seleccionable." },
          { k: "Init", v: "systemd." },
          { k: "Seguridad", v: "AppArmor, no SELinux." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "lsb_release -a", desc: "Versión y nombre en clave, si el paquete está instalado." },
          { cmd: "cat /etc/os-release", desc: "La ficha que leen los scripts. Funciona en casi todas." },
          { cmd: "sudo apt update", desc: "Baja la lista nueva de paquetes. Todavía no instala nada." },
          { cmd: "sudo apt upgrade", desc: "Aplica actualizaciones que no cambian dependencias de golpe." },
          { cmd: "apt search nginx", desc: "Busca en los índices ya descargados." },
          { cmd: "sudo apt install nginx", desc: "Instala el paquete y lo que le haga falta." },
          { cmd: "apt show nginx", desc: "Versión, tamaño y descripción." },
          { cmd: "sudo apt autoremove", desc: "Quita dependencias que ya nadie usa." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de Ubuntu",
      },
      {
        kind: "p",
        text: "Estas no están en Arch, Fedora ni Alpine. La consola de práctica de esta página las acepta y, si las escribes en otra distro, dice que no existen.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "snap list", desc: "Snaps instalados. El canal no es apt." },
          { cmd: "snap find firefox", desc: "Busca en la tienda Snap." },
          { cmd: "sudo snap install firefox", desc: "Instala desde Snap, no desde el archivo deb." },
          { cmd: "sudo snap refresh", desc: "Actualiza los snaps, aparte de apt upgrade." },
          { cmd: "ufw status", desc: "Estado del cortafuegos que Ubuntu documenta." },
          { cmd: "sudo ufw allow 22/tcp", desc: "Abre un puerto. Léelo antes de decir que sí." },
          { cmd: "ubuntu-drivers devices", desc: "Controladores adicionales, sobre todo de vídeo." },
          { cmd: "sudo add-apt-repository ppa:ejemplo/ppa", desc: "Añade un archivo personal. No es un gesto de Debian puro." },
          { cmd: "sudo do-release-upgrade", desc: "Salta a la siguiente versión de Ubuntu." },
          { cmd: "aa-status", desc: "Perfiles de AppArmor, la seguridad que usa Ubuntu en vez de SELinux." },
          { cmd: "pro status", desc: "Si la máquina tiene Ubuntu Pro." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "La sesión se llama Ubuntu. La vista de actividades y la búsqueda son de GNOME; el dock a la izquierda y los colores naranja son de Ubuntu. La tienda instala snaps y también debs. Firefox y el propio navegador de la tienda han vivido como snaps: arrancan un poco distintos a un deb y se actualizan por el canal de Snap, no solo con apt.",
      },
      {
        kind: "p",
        text: "Si GNOME no te encaja, no hace falta cambiar de familia. Kubuntu trae KDE Plasma, Xubuntu Xfce, Lubuntu LXQt, Ubuntu MATE y Ubuntu Budgie son el mismo archivo base con otro escritorio. Ubuntu Server no instala gráfico. Ubuntu Studio afina el mismo sistema para audio y vídeo.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "sudo apt full-upgrade es el que permite cambiar dependencias cuando una actualización LTS lo necesita. upgrade se niega a quitar paquetes. Lee la lista antes de decir que sí.",
      },
      {
        kind: "ext",
        label: "Documentación oficial de Ubuntu",
        href: "https://help.ubuntu.com",
      },
    ],
  },
  {
    id: "debian",
    title: "Debian",
    name: "DEBIAN",
    section: "7",
    group: "distros",
    blurb: "El proyecto comunitario del que salen Ubuntu y Mint. Estable significa que el software no se mueve hasta el siguiente lanzamiento.",
    related: ["ubuntu", "mint", "paquetes"],
    blocks: [
      {
        kind: "p",
        text: "Debian GNU/Linux se organiza en ramas. stable es la que se publica y se mantiene durante años, con parches de seguridad y casi ningún cambio de versión. testing es la cola del próximo stable. unstable, siempre llamada sid, es donde entra el software nuevo. Un escritorio de todos los días vive en stable.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "apt y dpkg. Snap no viene puesto." },
          { k: "Escritorio", v: "El instalador ofrece GNOME, KDE, Xfce, LXQt, MATE y otros. GNOME es la tarea por defecto." },
          { k: "Init", v: "systemd en el sistema que instala el instalador oficial." },
          { k: "Ritmo", v: "Un stable nuevo, más o menos, cada dos años." },
          { k: "Contrato", v: "El Contrato Social: el sistema libre es el producto, no un adorno." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/debian_version", desc: "El número de stable, o el nombre de la rama." },
          { cmd: "sudo apt update", desc: "Refresca índices." },
          { cmd: "sudo apt full-upgrade", desc: "La actualización completa recomendada en Debian." },
          { cmd: "apt policy nginx", desc: "De qué repositorio saldría el paquete." },
          { cmd: "sudo tasksel", desc: "Añade un escritorio u otro conjunto, como en el instalador." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de Debian",
      },
      {
        kind: "p",
        text: "Debian comparte apt con Ubuntu, pero no trae snap ni el salto de versión de Canonical. En la consola de práctica, snap responde que no está.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "apt-cache policy nginx", desc: "De qué rama y repositorio sale el candidato." },
          { cmd: "dpkg -l", desc: "Lo que dpkg tiene registrado, con su estado." },
          { cmd: "dpkg -L bash", desc: "Archivos que instaló ese paquete." },
          { cmd: "sudo aptitude", desc: "Frontal alternativo: resuelve conflictos con más preguntas." },
          { cmd: "apt-file search libssl.so", desc: "Qué paquete trae un archivo. Hay que actualizar su índice aparte." },
          { cmd: "reportbug nginx", desc: "Abre un informe de fallo contra el paquete Debian." },
          { cmd: "cat /etc/debian_version", desc: "stable pone un número. testing y sid, el nombre de la rama." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "El GNOME de Debian va más pelado que el de Ubuntu: otro fondo, otras aplicaciones por defecto, sin el dock de Canonical y sin snaps. Quien elige Xfce en el instalador obtiene un escritorio ligero, con panel propio, pensado para que la máquina no se distraiga. El gestor de login suele ser GDM si elegiste GNOME.",
      },
      {
        kind: "p",
        text: "El firmware que necesitan algunas tarjetas de red o de vídeo no siempre es libre. Las imágenes oficiales recientes pueden incluir el repositorio non-free-firmware para que el hardware arranque. Eso no convierte el resto del archivo en software privativo.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Mezclar stable con paquetes de testing «solo este programa» es la receta clásica de un Debian que ya no se actualiza limpio. Si necesitas una versión nueva de una aplicación, mira backports antes de cambiar de rama.",
      },
      {
        kind: "ext",
        label: "Manuales de Debian",
        href: "https://www.debian.org/doc/",
      },
    ],
  },
  {
    id: "fedora",
    title: "Fedora",
    name: "FEDORA",
    section: "7",
    group: "distros",
    blurb: "Donde se prueba lo que luego baja hacia Red Hat. GNOME casi sin retoques, Wayland y SELinux en modo enforcing.",
    related: ["redhat", "graficos", "paquetes"],
    blocks: [
      {
        kind: "p",
        text: "Fedora Linux sale cada seis meses, más o menos, y cada versión se mantiene cerca de trece. No es una rolling release: hay un salto de versión, con dnf system-upgrade. El escritorio Workstation es el GNOME del proyecto GNOME, no una variante con dock propio. Si quieres ver cómo se diseñó GNOME este año, Fedora es el sitio.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "dnf y rpm. Flatpak encaja bien para aplicaciones de escritorio." },
          { k: "Escritorio", v: "Workstation: GNOME. Spins oficiales: KDE, Xfce, Sway y otros." },
          { k: "Sesión", v: "Wayland por defecto." },
          { k: "Init", v: "systemd. El proyecto está muy cerca de su desarrollo." },
          { k: "Seguridad", v: "SELinux en enforcing. No lo desactives como primer reflejo." },
          { k: "Inmutables", v: "Silverblue (GNOME) y Kinoite (KDE) actualizan una imagen, no paquetes sueltos." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/fedora-release", desc: "El número de versión." },
          { cmd: "sudo dnf upgrade", desc: "Actualiza el sistema." },
          { cmd: "sudo dnf install htop", desc: "Instala desde los repos de Fedora." },
          { cmd: "dnf search htop", desc: "Busca." },
          { cmd: "dnf info htop", desc: "Ficha del paquete." },
          { cmd: "getenforce", desc: "Debe decir Enforcing." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de Fedora",
      },
      {
        kind: "p",
        text: "No hay apt ni pacman. dnf y SELinux son el paisaje. La consola de práctica de Fedora rechaza los gestores de las otras familias.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "dnf group list", desc: "Entornos de escritorio empaquetados como grupo." },
          { cmd: "sudo dnf group install 'KDE Plasma Workspaces'", desc: "Instala un spin sin cambiar de ISO." },
          { cmd: "rpm -q bash", desc: "Pregunta al formato rpm, por debajo de dnf." },
          { cmd: "sudo dnf system-upgrade download", desc: "Prepara el salto a la siguiente versión de Fedora." },
          { cmd: "flatpak remotes", desc: "Tiendas Flatpak. Flathub se añade aparte, no viene impuesto." },
          { cmd: "rpm-ostree status", desc: "En Silverblue y Kinoite. En la Fedora clásica no es el gestor del día a día." },
          { cmd: "ls -Z /etc", desc: "Contextos de SELinux, la columna extra." },
          { cmd: "sudo setenforce 0", desc: "Apaga la política hasta reiniciar. No es el arreglo." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Abres la vista de actividades, escribes el nombre de la aplicación y no hay un menú de inicio clásico. Los ajustes del sistema son los de GNOME, sin una capa gruesa de la distro encima. El software de la tienda puede ofrecer la versión Fedora y, si lo configuraste, la de Flatpak (Flathub).",
      },
      {
        kind: "p",
        text: "Códecs restringidos y el controlador de NVIDIA no están en el repositorio legal de Fedora. RPM Fusion es el repositorio de terceros que la comunidad usa para eso. Es una decisión de licencias, no un descuido.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Si un programa no puede leer un archivo y los permisos de Unix parecen correctos, mira SELinux: ausearch o journalctl, y el contexto con ls -Z. setenforce 0 apaga la política hasta el reinicio y no arregla la causa.",
      },
      {
        kind: "ext",
        label: "Documentación de Fedora",
        href: "https://docs.fedoraproject.org",
      },
    ],
  },
  {
    id: "arch",
    title: "Arch Linux",
    name: "ARCH",
    section: "7",
    group: "distros",
    blurb: "Rolling release y KISS práctico: el sistema base es poco, y el wiki explica el resto. No trae escritorio hasta que lo instalas.",
    related: ["arch-instalacion", "graficos", "paquetes", "elegir"],
    blocks: [
      {
        kind: "p",
        text: "Arch no tiene versiones con nombre. El medio de instalación es una foto de un día, y a partir de ahí el sistema se actualiza seguido con pacman -Syu. Lo que no actualizas durante meses no «se queda estable»: se queda atrás, y el salto se hace más brusco.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "pacman. El AUR es un sitio de recetas, mantenido por usuarios, no por Arch." },
          { k: "Escritorio", v: "Ninguno. GNOME, Plasma, Xfce, Sway o Hyprland se instalan igual de explícitos." },
          { k: "Instalador", v: "A mano, o con archinstall. Los dos caminos están en Instalar Arch." },
          { k: "Init", v: "systemd." },
          { k: "Documentación", v: "La ArchWiki. Sirve aunque no uses Arch." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo pacman -Syu", desc: "Sincroniza bases y actualiza todo. Es el mantenimiento normal." },
          { cmd: "pacman -Ss firefox", desc: "Busca en los repos oficiales." },
          { cmd: "sudo pacman -S firefox", desc: "Instala." },
          { cmd: "sudo pacman -Rns firefox", desc: "Quita el paquete y las dependencias que quedaron huérfanas." },
          { cmd: "pacman -Qe", desc: "Lo que instalaste tú, no las dependencias." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de Arch",
      },
      {
        kind: "p",
        text: "pacman no existe en las otras consolas de este manual. yay y paru tampoco vienen instalados: si los escribes aquí, la práctica te dice que no están.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "pacman -Qi bash", desc: "Ficha de un paquete ya instalado." },
          { cmd: "pacman -F nombre.so", desc: "Qué paquete oficial trae ese archivo. Puede pedir sincronizar el índice." },
          { cmd: "sudo pacman -Rns paquete", desc: "Quita el paquete y las dependencias que se quedaron huérfanas." },
          { cmd: "makepkg -si", desc: "Construye un PKGBUILD del directorio actual y lo instala." },
          { cmd: "sudo pacman-key --refresh-keys", desc: "Actualiza las firmas de los repositorios." },
          { cmd: "yay -S paquete", desc: "Un helper del AUR. No es parte de Arch y no está en la consola base." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Hasta que instalas un display manager y un entorno, Arch arranca en consola. Un Plasma mínimo de verdad no es un paquete suelto: es un grupo, más una sesión gráfica.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo pacman -S plasma-meta sddm", desc: "KDE Plasma y su pantalla de login." },
          { cmd: "sudo systemctl enable sddm", desc: "Entra al gráfico en el próximo arranque." },
          { cmd: "sudo pacman -S gnome gdm", desc: "La otra puerta habitual. enable gdm, no los dos a la vez." },
        ],
      },
      {
        kind: "p",
        text: "Hyprland y Sway se ven mucho en Arch porque la distro no te empuja un escritorio. Eso no los hace «el escritorio de Arch». Son elecciones tuyas, con su propia configuración en archivos de texto.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Un helper del AUR (yay, paru) ejecuta PKGBUILDs escritos por desconocidos. Léelos antes. No hace falta AUR para tener un escritorio.",
      },
      {
        kind: "ext",
        label: "ArchWiki",
        href: "https://wiki.archlinux.org",
      },
    ],
  },
  {
    id: "arch-instalacion",
    title: "Instalar Arch",
    name: "ARCHINST",
    section: "8",
    group: "distros",
    blurb:
      "Guía base para dejar Arch arrancando: la instalación clásica, orden por orden, y el menú archinstall que viene en la misma ISO.",
    related: ["arch", "graficos", "paquetes"],
    blocks: [
      {
        kind: "p",
        text: "Las dos vías salen de la misma imagen oficial, arrancada desde un USB. En la ISO eres root y la shell es zsh: no hace falta sudo. Lo que instales con pacstrap es el sistema nuevo, montado en /mnt. archinstall escribe ese sistema por ti; la vía manual es la misma receta, visible.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Formatear el disco equivocado borra lo que hubiera. Haz el primer intento en una máquina virtual, o desconecta los discos que no quieras tocar. Esta guía asume UEFI. Si cat /sys/firmware/efi/fw_platform_size no imprime nada, estás en BIOS: para ahí y sigue el esquema BIOS de la wiki, no este.",
      },
      {
        kind: "h",
        text: "Antes de cualquiera de las dos",
      },
      {
        kind: "ul",
        items: [
          "Baja la ISO solo desde archlinux.org/download y comprueba la firma o el checksum de esa página.",
          "Grábala en un USB. En el firmware, desactiva Secure Boot: la imagen oficial no arranca con él puesto.",
          "Arranca la entrada Arch Linux install medium. Llegas a una consola, no a un escritorio.",
        ],
      },
      {
        kind: "cmds",
        items: [
          { cmd: "loadkeys la-latin1", desc: "Teclado latinoamericano. us si el teclado es estadounidense. list-keymaps lista el resto." },
          { cmd: "cat /sys/firmware/efi/fw_platform_size", desc: "64 significa UEFI de 64 bits. Es el caso de esta guía." },
          { cmd: "ip link", desc: "Nombre de la interfaz. El cable suele tener red sola." },
          { cmd: "ping -c 3 archlinux.org", desc: "Si responde, puedes instalar. Si no, falta red." },
          { cmd: "timedatectl", desc: "El reloj de la ISO ya se sincroniza. Debe verse NTP activo." },
        ],
      },
      {
        kind: "p",
        text: "Con Wi-Fi, iwctl abre su propio prompt. station lista el dispositivo (a menudo wlan0), scan busca, get-networks muestra nombres y connect pide la clave. exit vuelve a la shell. Vuelve a probar el ping.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "iwctl", desc: "Entra al cliente de iwd." },
          { cmd: "station wlan0 scan", desc: "Dentro de iwctl. El nombre sale de device list." },
          { cmd: "station wlan0 get-networks", desc: "Redes visibles." },
          { cmd: "station wlan0 connect NOMBRE", desc: "Pide la contraseña y asocia." },
        ],
      },
      {
        kind: "h",
        text: "Vía manual",
      },
      {
        kind: "p",
        text: "lsblk enseña discos y particiones. Un SATA aparece como /dev/sda; un NVMe, como /dev/nvme0n1, y sus particiones llevan p1, p2. En los ejemplos, sdX es el disco vacío que elegiste. No reutilices una partición EFI que ya arranque otro sistema: formatearla le quita el arranque.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "lsblk -f", desc: "Discos, particiones y si ya tienen sistema de archivos." },
          { cmd: "cfdisk /dev/sdX", desc: "Tabla gpt. Crea las particiones y escribe con Write." },
        ],
      },
      {
        kind: "kv",
        rows: [
          { k: "sdX1", v: "EFI System, 1 GiB. Será /boot." },
          { k: "sdX2", v: "Linux swap. Opcional. 4 GiB alcanzan; también puedes dejarla fuera y usar zram después." },
          { k: "sdX3", v: "Linux root (x86-64). El resto del disco. Será /." },
        ],
      },
      {
        kind: "cmds",
        items: [
          { cmd: "mkfs.fat -F 32 /dev/sdX1", desc: "Formatea la EFI nueva. No lo hagas sobre una EFI que ya uses." },
          { cmd: "mkswap /dev/sdX2", desc: "Solo si creaste swap." },
          { cmd: "mkfs.ext4 /dev/sdX3", desc: "La raíz. ext4 es la base simple. btrfs es otra decisión, no este mínimo." },
          { cmd: "mount /dev/sdX3 /mnt", desc: "Monta la raíz del sistema nuevo." },
          { cmd: "mount --mkdir /dev/sdX1 /mnt/boot", desc: "La EFI queda en /boot, que es lo más simple para systemd-boot." },
          { cmd: "swapon /dev/sdX2", desc: "Activa la swap, si existe, antes de generar el fstab." },
        ],
      },
      {
        kind: "p",
        text: "Los espejos están en /etc/pacman.d/mirrorlist. Sube al principio uno cercano, o deja que reflector elija. Si reflector no está, edita el archivo a mano: el orden de esa lista es el orden de descarga.",
      },
      {
        kind: "cmds",
        items: [
          {
            cmd: "reflector --country Mexico --latest 10 --sort rate --save /etc/pacman.d/mirrorlist",
            desc: "Opcional. Cambia el país si hace falta. Esto solo afecta a la instalación.",
          },
          {
            cmd: "pacstrap -K /mnt base linux linux-firmware networkmanager sudo nano",
            desc: "Sistema mínimo. -K crea un llavero de pacman nuevo en /mnt. Añade intel-ucode o amd-ucode según el procesador.",
          },
          { cmd: "genfstab -U /mnt >> /mnt/etc/fstab", desc: "Escribe el arranque de discos por UUID. Ábrelo y míralo antes de seguir." },
          { cmd: "arch-chroot -S /mnt", desc: "Entras al sistema nuevo. El prompt cambia. -S es el modo systemd que usa la guía oficial." },
        ],
      },
      {
        kind: "p",
        text: "A partir de aquí las rutas son las del sistema instalado, no las de la ISO. La zona del ejemplo es America/Mexico_City. Lista el resto con ls /usr/share/zoneinfo.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "ln -sf /usr/share/zoneinfo/America/Mexico_City /etc/localtime", desc: "Zona horaria." },
          { cmd: "hwclock --systohc", desc: "Guarda esa hora en el reloj del firmware." },
          { cmd: "passwd", desc: "Contraseña de root. No la dejes vacía." },
          { cmd: "systemctl enable NetworkManager", desc: "Sin esto, al reiniciar no hay red. El paquete ya entró con pacstrap." },
          { cmd: "useradd -m -G wheel -s /bin/bash tuusuario", desc: "Usuario de todos los días, en el grupo que podrá usar sudo." },
          { cmd: "passwd tuusuario", desc: "Su contraseña." },
          { cmd: "EDITOR=nano visudo", desc: "Quita el # de la línea %wheel ALL=(ALL:ALL) ALL." },
        ],
      },
      {
        kind: "pre",
        text: "# /etc/locale.gen  — deja sin # estas dos y corre locale-gen\nen_US.UTF-8 UTF-8\nes_MX.UTF-8 UTF-8\n\n# /etc/locale.conf\nLANG=es_MX.UTF-8\n\n# /etc/vconsole.conf\nKEYMAP=la-latin1\n\n# /etc/hostname\narch\n\n# /etc/hosts\n127.0.0.1  localhost\n::1        localhost\n127.0.1.1  arch.localdomain arch",
      },
      {
        kind: "p",
        text: "locale-gen después de editar locale.gen. Si el teclado de la consola es us, KEYMAP=us. hostnamectl no funciona aquí: no hay dbus. El archivo basta.",
      },
      {
        kind: "h",
        text: "Arranque con systemd-boot",
      },
      {
        kind: "p",
        text: "Con la EFI montada en /boot, systemd-boot no necesita un paquete aparte. El UUID de la raíz sale de blkid. Va en la línea options, no se inventa.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "bootctl install", desc: "Instala systemd-boot en la EFI." },
          { cmd: "blkid -s UUID -o value /dev/sdX3", desc: "El UUID de la raíz. Cópialo en la entrada de abajo." },
        ],
      },
      {
        kind: "pre",
        text: "# /boot/loader/loader.conf\ndefault arch.conf\ntimeout 3\nconsole-mode max\neditor no\n\n# /boot/loader/entries/arch.conf\ntitle   Arch Linux\nlinux   /vmlinuz-linux\ninitrd  /initramfs-linux.img\noptions root=UUID=PON-AQUI-EL-UUID rw",
      },
      {
        kind: "note",
        tone: "tip",
        text: "Si instalaste intel-ucode, añade initrd /intel-ucode.img encima de la línea del initramfs. Con amd-ucode el archivo es /amd-ucode.img. Las dos líneas initrd se quedan: primero el microcódigo, luego el initramfs.",
      },
      {
        kind: "p",
        text: "GRUB es la otra puerta, útil en BIOS o si vas a convivir con otro sistema. Sigue siendo dentro del chroot, con la EFI en /boot.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "pacman -S grub efibootmgr", desc: "Solo si eliges GRUB en vez de systemd-boot. No instales los dos." },
          {
            cmd: "grub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=GRUB",
            desc: "Escribe el cargador en la EFI.",
          },
          { cmd: "grub-mkconfig -o /boot/grub/grub.cfg", desc: "Genera el menú. Si el microcódigo está instalado, lo incorpora." },
        ],
      },
      {
        kind: "cmds",
        items: [
          { cmd: "exit", desc: "Sales del chroot y vuelves a la ISO." },
          { cmd: "umount -R /mnt", desc: "Desmonta el sistema nuevo." },
          { cmd: "reboot", desc: "Quita el USB cuando se apague la pantalla. Entras con tu usuario, no hace falta la ISO." },
        ],
      },
      {
        kind: "h",
        text: "Vía archinstall",
      },
      {
        kind: "p",
        text: "archinstall viene en la ISO. Es un menú de texto, no un instalador gráfico: hace el particionado, el pacstrap, el usuario, la red y, si se lo pides, un escritorio. El sistema que queda es Arch. Los perfiles (GNOME, Plasma y compañía) son recetas de archinstall, no paquetes mantenidos como tal: mira qué van a instalar antes de aceptar.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "archinstall", desc: "Arranca el menú guiado. Es lo mismo que archinstall guided." },
        ],
      },
      {
        kind: "kv",
        rows: [
          { k: "Espejos", v: "Elige tu país. Es la lista con la que va a bajar el sistema." },
          { k: "Disco", v: "Best-effort default layout reparte solo y borra ese disco. El particionado manual no te impide crear particiones mal alineadas o solapadas." },
          { k: "Archivos", v: "ext4 si quieres lo simple. btrfs si luego vas a usar instantáneas." },
          { k: "Cifrado", v: "Opcional. Si lo activas, sin la frase no entra el sistema." },
          { k: "Bootloader", v: "systemd-boot en UEFI. GRUB si es BIOS o vas a arrancar otro sistema." },
          { k: "Perfil", v: "Minimal deja la consola. Desktop abre otro menú: GNOME, Plasma, Xfce, Sway, Hyprland." },
          { k: "Audio", v: "PipeWire." },
          { k: "Red", v: "NetworkManager. En cableado también puede quedar systemd-networkd." },
          { k: "Usuario", v: "Crea uno y márcalo como superusuario. No dejes la contraseña de root vacía: puedes quedarte sin forma de entrar." },
          { k: "Zona e idioma", v: "America/Mexico_City, teclado la-latin1 o us, locale es_MX.UTF-8." },
          { k: "Kernel", v: "linux, el normal. linux-lts es el otro si prefieres ir un paso atrás." },
        ],
      },
      {
        kind: "p",
        text: "Cuando el resumen cuadre, Install. Al terminar, reboot y quita el USB. La configuración se puede guardar desde el propio menú y repetir con archinstall --config ese archivo. Un ensayo sin escribir en el disco es archinstall --dry-run.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Si pides ayuda, di que usaste archinstall. El registro queda en /var/log/archinstall/install.log. Un perfil no es soporte de los mantenedores de esos paquetes: si el escritorio falla, el paquete se depura igual, pero la selección fue de la receta.",
      },
      {
        kind: "h",
        text: "El primer arranque",
      },
      {
        kind: "p",
        text: "Entras con el usuario que creaste. La red, si NetworkManager quedó habilitado, se maneja con nmcli o con el icono del escritorio. A partir de aquí el mantenimiento es el de la página Arch Linux: el sistema se mueve entero.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo pacman -Syu", desc: "Primera actualización. En Arch no se instala sin haber sincronizado." },
          { cmd: "nmcli device wifi connect NOMBRE password CLAVE", desc: "Si el escritorio todavía no está y el Wi-Fi no se copió de la ISO." },
        ],
      },
      {
        kind: "ext",
        label: "Guía oficial de instalación",
        href: "https://wiki.archlinux.org/title/Installation_guide",
      },
      {
        kind: "ext",
        label: "Archinstall en la wiki",
        href: "https://wiki.archlinux.org/title/Archinstall",
      },
    ],
  },
  {
    id: "redhat",
    title: "Red Hat Enterprise Linux",
    name: "RHEL",
    section: "7",
    group: "distros",
    blurb: "La distribución de suscripción para servidores y escritorios que tienen que seguir iguales durante años.",
    related: ["fedora", "paquetes", "procesos"],
    blocks: [
      {
        kind: "p",
        text: "RHEL es la pieza que las empresas instalan cuando el contrato importa tanto como el software. Cada versión mayor se mantiene cerca de una década, con correcciones y cambios pequeños, no con el GNOME de la semana. Fedora va por delante y prueba ideas. CentOS Stream es la rama de desarrollo, un poco por delante de RHEL, no una copia gratuita. Las copias compatibles, construidas por otros, son Rocky Linux y AlmaLinux.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "dnf y rpm, como Fedora, sobre repositorios de Red Hat." },
          { k: "Escritorio", v: "La variante Workstation instala GNOME. El servidor, a menudo, ninguno." },
          { k: "Init", v: "systemd. Red Hat lo empujó hasta volverlo el init de casi todos." },
          { k: "Seguridad", v: "SELinux enforcing. Es parte del producto, no un extra." },
          { k: "Acceso", v: "Hace falta suscripción. Hay un programa de desarrollador para laboratorio." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/redhat-release", desc: "Versión mayor y menor." },
          { cmd: "subscription-manager status", desc: "Si la máquina está suscrita y a qué." },
          { cmd: "sudo dnf update", desc: "Aplica erratas. En RHEL, update y upgrade se parecen; la política manda." },
          { cmd: "sudo systemctl status", desc: "El árbol de unidades. En servidores es la página de inicio." },
          { cmd: "sudo dnf install cockpit", desc: "Consola web para administrar sin estar delante." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de RHEL",
      },
      {
        kind: "p",
        text: "Comparte dnf con Fedora y añade la suscripción, Cockpit y podman como camino documentado. apt y pacman no existen en esta consola.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "subscription-manager identity", desc: "A qué cuenta y qué sistema está registrada la máquina." },
          { cmd: "sudo subscription-manager repos --list", desc: "Repositorios que la suscripción habilita." },
          { cmd: "sudo yum update", desc: "El nombre viejo. En RHEL reciente llama a dnf." },
          { cmd: "rpm -qa", desc: "Todo lo que el formato rpm tiene instalado." },
          { cmd: "podman ps", desc: "Contenedores. Red Hat documenta podman, no Docker." },
          { cmd: "podman run --rm ubi9 cat /etc/redhat-release", desc: "Un contenedor de la imagen Universal Base Image, si la máquina puede bajarla." },
          { cmd: "sudo systemctl enable --now cockpit.socket", desc: "Deja la consola web escuchando." },
          { cmd: "getenforce", desc: "SELinux forma parte del producto. Debe decir Enforcing." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "La estación de trabajo es un GNOME conservador: la versión que había cuando salió esa mayor, más parches, no la última. Está pensada para entrar, usar el navegador, una suite y herramientas internas, y que un departamento de sistemas pueda describirla dentro de un año. No es el lugar donde mirar el escritorio más nuevo. Para eso está Fedora.",
      },
      {
        kind: "p",
        text: "En servidores ni siquiera se instala. La administración gráfica, cuando existe, es Cockpit en el navegador: servicios, discos, terminal y actualizaciones, con la sesión SSH por debajo.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "Podman, y no Docker, es el motor de contenedores que Red Hat documenta en RHEL. La sintaxis de podman run se parece a la de docker a propósito.",
      },
      {
        kind: "ext",
        label: "Documentación de Red Hat",
        href: "https://docs.redhat.com",
      },
    ],
  },
  {
    id: "opensuse",
    title: "openSUSE",
    name: "OPENSUSE",
    section: "7",
    group: "distros",
    blurb: "Dos ritmos, un gestor: Leap va con calma y Tumbleweed rueda. YaST administra el sistema en gráfico y en texto.",
    related: ["fedora", "paquetes", "graficos"],
    blocks: [
      {
        kind: "p",
        text: "openSUSE no es una sola cadencia. Leap se alinea con SUSE Linux Enterprise: versiones quietas, para quien quiere un escritorio predecible. Tumbleweed es rolling release, con pruebas automatizadas antes de publicar la instantánea. Las dos comparten zypper, YaST y el mismo aspecto de familia.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "zypper y rpm." },
          { k: "Escritorio", v: "KDE Plasma y GNOME son de primera. Plasma está especialmente cuidado." },
          { k: "Admin", v: "YaST: módulos gráficos y el mismo YaST en la terminal." },
          { k: "Discos", v: "El instalador propone Btrfs y snapper: una instantánea antes de actualizar." },
          { k: "Init", v: "systemd." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "sudo zypper refresh", desc: "Refresca repositorios." },
          { cmd: "sudo zypper update", desc: "Actualiza paquetes en Leap." },
          { cmd: "sudo zypper dup", desc: "El salto de instantánea en Tumbleweed. No es el comando de Leap." },
          { cmd: "sudo zypper install htop", desc: "Instala." },
          { cmd: "zypper search htop", desc: "Busca." },
          { cmd: "sudo yast", desc: "Abre YaST en texto, dentro de la terminal." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de openSUSE",
      },
      {
        kind: "p",
        text: "zypper, YaST y snapper no se usan en las otras distros de este manual. dup y update no son intercambiables.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "zypper lr", desc: "Lista los repositorios configurados." },
          { cmd: "sudo zypper ar URL alias", desc: "Añade un repositorio." },
          { cmd: "sudo zypper dup", desc: "Salto de instantánea. Es el gesto de Tumbleweed, no el de Leap." },
          { cmd: "sudo zypper patch", desc: "Aplica parches marcados, más estrecho que update." },
          { cmd: "sudo yast2 users", desc: "Un módulo gráfico concreto. yast a secas abre el texto." },
          { cmd: "snapper list", desc: "Instantáneas de Btrfs que el instalador deja preparadas." },
          { cmd: "sudo snapper rollback N", desc: "Vuelve a una instantánea. Hay que saber el número." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Si elegiste Plasma, el escritorio se parece a lo que mucha gente espera de un ordenador: panel abajo, menú de aplicaciones, bandeja, y un centro de ajustes que no esconde las opciones. YaST aparece como un panel de control aparte, con módulos de red, usuarios, software y cortafuegos. La versión gráfica y la de texto tocan los mismos ajustes.",
      },
      {
        kind: "p",
        text: "GNOME también está soportado de verdad, no como un spin olvidado. El login, con SDDM en Plasma o GDM en GNOME, deja elegir la sesión si hay más de una instalada.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "Si una actualización de Tumbleweed sale mal, snapper puede devolverte a la instantánea anterior desde el arranque, antes de entrar al escritorio. Conviene saber que existe antes de necesitarla.",
      },
      {
        kind: "ext",
        label: "Documentación de openSUSE",
        href: "https://en.opensuse.org/Portal:Documentation",
      },
    ],
  },
  {
    id: "mint",
    title: "Linux Mint",
    name: "MINT",
    section: "7",
    group: "distros",
    blurb: "Escritorio Cinnamon sobre una Ubuntu LTS. Hecho para que el primer día se parezca a un ordenador, no a un experimento.",
    related: ["ubuntu", "debian", "graficos"],
    blocks: [
      {
        kind: "p",
        text: "Linux Mint toma una Ubuntu LTS y le cambia el escritorio, la tienda, el gestor de actualizaciones y varias decisiones que en Ubuntu empujan Snap. La edición principal es Cinnamon, escrito por el propio equipo de Mint. También hay MATE y Xfce. LMDE, Linux Mint Debian Edition, apoya la misma idea sobre Debian en lugar de Ubuntu, por si esa base dejara de servir.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Base", v: "Ubuntu LTS en la edición principal. Debian en LMDE." },
          { k: "Paquetes", v: "apt. Snap viene desactivado a propósito." },
          { k: "Escritorio", v: "Cinnamon: panel, menú y bandeja. No es GNOME Shell." },
          { k: "Respaldo", v: "Timeshift, para instantáneas del sistema, está en el flujo recomendado." },
          { k: "Init", v: "systemd." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "p",
        text: "Es la terminal de Ubuntu. Sirven apt update, apt install y /etc/os-release. Lo propio de Mint está en herramientas gráficas que también tienen nombre de paquete.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/os-release", desc: "Verás ID=linuxmint y la Ubuntu en la que se apoya." },
          { cmd: "sudo apt update && sudo apt upgrade", desc: "Lo mismo que en Ubuntu." },
          { cmd: "inxi -F", desc: "Informe de hardware, si inxi está instalado. Mint suele traerlo." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de Mint",
      },
      {
        kind: "p",
        text: "La base es apt, como Ubuntu, pero snap no responde: Mint lo quita. Lo propio son inxi, Timeshift y las herramientas mint*.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "inxi -Fxz", desc: "Informe de hardware, sin mostrar datos de red sensibles." },
          { cmd: "timeshift --list", desc: "Instantáneas del sistema. No incluye tus documentos si así lo configuraste." },
          { cmd: "sudo timeshift --create", desc: "Crea una instantánea antes de un cambio grande." },
          { cmd: "mintupdate", desc: "Abre el gestor de actualizaciones, el mismo de la bandeja." },
          { cmd: "mintreport", desc: "Informes del sistema y de los fallos que Mint recoge." },
          { cmd: "cinnamon --version", desc: "La versión del escritorio, no la de Ubuntu." },
          { cmd: "snap list", desc: "En Mint esta orden no está. La práctica te lo dice en vez de buscar un paquete." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "Cinnamon abre un menú con categorías, deja iconos en el escritorio y mantiene una bandeja visible. Los atajos y el panel se editan en Ajustes del sistema, sin instalar un programa aparte. El gestor de actualizaciones separa actualizaciones seguras de las que cambian el núcleo o los controladores, y te pide que mires antes de aplicar esas.",
      },
      {
        kind: "p",
        text: "El escritorio no persigue la última idea de GNOME. Persigue que alguien que viene de Windows encuentre el menú, el panel y la papelera donde los busca. La terminal sigue ahí, igual de capaz.",
      },
      {
        kind: "note",
        tone: "tip",
        text: "Timeshift no es una copia de tus documentos si lo dejas en el modo de sistema. Copia el sistema. Los archivos de /home se respaldan aparte, con la herramienta de copias de Mint o con la tuya.",
      },
      {
        kind: "ext",
        label: "Documentación de Linux Mint",
        href: "https://linuxmint.com/documentation.php",
      },
    ],
  },
  {
    id: "alpine",
    title: "Alpine Linux",
    name: "ALPINE",
    section: "7",
    group: "distros",
    blurb: "Pequeña, con musl y OpenRC. Es la base de muchísimas imágenes de contenedor. El escritorio existe, y no es el motivo.",
    related: ["paquetes", "procesos", "elegir"],
    blocks: [
      {
        kind: "p",
        text: "Alpine cabe en muy poco sitio porque no usa la biblioteca C de GNU ni el conjunto GNU de utilidades ni systemd. Usa musl, BusyBox en los perfiles mínimos, y OpenRC para arrancar servicios. Un binario compilado en Ubuntu no se copia y se ejecuta aquí: la libc no es la misma.",
      },
      {
        kind: "kv",
        rows: [
          { k: "Paquetes", v: "apk." },
          { k: "Init", v: "OpenRC. Los comandos son rc-service y rc-update, no systemctl." },
          { k: "Usuario", v: "coreutils de GNU no es lo que hay por defecto. Se puede añadir." },
          { k: "Escritorio", v: "Opcional. setup-desktop instala gnome, plasma, xfce, mate, sway o lxqt." },
          { k: "Uso típico", v: "Contenedores, cortafuegos, aparatos pequeños, sistemas que quieres leer enteros." },
        ],
      },
      {
        kind: "h",
        text: "En la terminal",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "cat /etc/alpine-release", desc: "La versión." },
          { cmd: "apk update", desc: "Refresca índices." },
          { cmd: "apk upgrade", desc: "Actualiza." },
          { cmd: "apk add htop", desc: "Instala. En Alpine muchas tareas se hacen como root." },
          { cmd: "apk search htop", desc: "Busca." },
          { cmd: "rc-service sshd status", desc: "Estado de un servicio OpenRC." },
          { cmd: "rc-update add sshd", desc: "Lo deja en el arranque, en el runlevel default." },
        ],
      },
      {
        kind: "h",
        text: "Órdenes propias de Alpine",
      },
      {
        kind: "p",
        text: "apk y OpenRC sustituyen a apt, dnf, pacman y systemctl. En esta consola, systemctl responde que uses rc-service.",
      },
      {
        kind: "cmds",
        items: [
          { cmd: "apk info htop", desc: "Ficha de un paquete, sin instalarlo." },
          { cmd: "apk policy htop", desc: "De qué repositorio saldría." },
          { cmd: "apk del htop", desc: "Lo quita. En Alpine muchas de estas órdenes se hacen como root." },
          { cmd: "rc-status", desc: "Servicios del runlevel actual." },
          { cmd: "rc-service sshd restart", desc: "Reinicia un servicio. No es systemctl restart." },
          { cmd: "rc-update del sshd", desc: "Lo saca del arranque." },
          { cmd: "setup-desktop", desc: "Pregunta gnome, plasma, xfce, mate, sway o lxqt e instala el elegido." },
          { cmd: "setup-alpine", desc: "El instalador. Dentro de un sistema ya instalado no vuelve a empezar." },
          { cmd: "systemctl status", desc: "No existe aquí. La práctica señala OpenRC." },
        ],
      },
      {
        kind: "h",
        text: "En el escritorio",
      },
      {
        kind: "p",
        text: "No arranca en gráfico. Como root, setup-desktop pregunta el entorno, instala Xorg o el compositor, el gestor de login y los servicios de OpenRC, y al reiniciar aparece LightDM si elegiste Xfce. Xfce es la opción sobria: un panel, un gestor de archivos y poco más. Sway está en la lista, pero el propio asistente no lo trata igual que a los escritorios con login gráfico.",
      },
      {
        kind: "p",
        text: "Hace falta el repositorio community, un usuario que no sea root, y permisos para el vídeo y el sonido. El wiki lo da por pasos. En un contenedor nada de esto importa: ahí Alpine no tiene pantalla, y ese es el caso común.",
      },
      {
        kind: "note",
        tone: "warn",
        text: "Si un script asume bash y coreutils, en Alpine falla. ash no es bash. apk add bash coreutils cuando de verdad los necesitas, no por reflejo en cada imagen.",
      },
      {
        kind: "ext",
        label: "Wiki de Alpine Linux",
        href: "https://wiki.alpinelinux.org",
      },
    ],
  },
];
