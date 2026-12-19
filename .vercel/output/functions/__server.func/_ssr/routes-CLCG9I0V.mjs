import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { a as DialogPortal, i as DialogDescription, n as DialogClose, o as DialogTitle, r as DialogContent, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CLCG9I0V.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var corePages = [
	{
		id: "inicio",
		title: "Meow Terminal",
		name: "MEOW",
		section: "7",
		group: "manual",
		blurb: "Un manual de estudio para leer Linux desde el terminal y desde el escritorio. No sustituye a man, pero te dice por dónde empezar.",
		related: [
			"linux",
			"terminal",
			"elegir"
		],
		blocks: [
			{
				kind: "pre",
				text: "  /\\_/\\\n ( o.o )   meow@manual\n  > ^ <    documentación de Linux"
			},
			{
				kind: "p",
				text: "Meow Terminal organiza lo que suele estar repartido entre páginas man, wikis y foros: qué es Linux, cómo se habla con él desde la shell, y en qué se diferencia cada distribución cuando enciendes la pantalla gráfica."
			},
			{
				kind: "h",
				text: "Cómo está organizado"
			},
			{
				kind: "ul",
				items: [
					"Fundamentos: el núcleo, el terminal y cómo elegir una distro.",
					"El sistema: archivos, permisos, comandos, texto, procesos, red, paquetes, shell y gráfico.",
					"Distribuciones: Ubuntu, Debian, Fedora, Arch, Red Hat, openSUSE, Linux Mint y Alpine, cada una en terminal y en escritorio."
				]
			},
			{
				kind: "h",
				text: "Dos formas de leer"
			},
			{
				kind: "p",
				text: "Escritorio es este manual, con índice y notas. Terminal es un lector: ls, cd, cat y man recorren las mismas páginas. No es tu shell real y no toca el disco."
			},
			{
				kind: "h",
				text: "Notas"
			},
			{
				kind: "p",
				text: "Cada página tiene una libreta. Puedes anotar un comando, una duda o algo que quieras probar después. Se guardan en este navegador, en este aparato. No hay cuenta y no salen de aquí."
			},
			{
				kind: "note",
				tone: "tip",
				text: "En cualquier orden del catálogo, Anotar la deja escrita en el borrador de la libreta de esa página."
			}
		]
	},
	{
		id: "linux",
		title: "Qué es Linux",
		name: "LINUX",
		section: "7",
		group: "manual",
		blurb: "El núcleo, el sistema GNU y la distribución no son la misma cosa. Conviene separarlos antes de instalar nada.",
		related: [
			"terminal",
			"elegir",
			"paquetes"
		],
		blocks: [
			{
				kind: "p",
				text: "Linux, en sentido estricto, es el núcleo: el programa que habla con el procesador, la memoria, los discos y la red, y reparte el tiempo entre procesos. Lo anunció Linus Torvalds en 1991. No trae escritorio, ni navegador, ni el comando ls."
			},
			{
				kind: "p",
				text: "Esas piezas vienen del proyecto GNU y de muchos otros. Por eso se dice GNU/Linux: núcleo Linux más un espacio de usuario (coreutils, bash, glibc, compiladores). Lo que descargas e instalas —Ubuntu, Fedora, Arch— es una distribución: un núcleo, un conjunto de programas, un instalador, un gestor de paquetes y unas decisiones de diseño."
			},
			{
				kind: "h",
				text: "Ideas que se repiten"
			},
			{
				kind: "ul",
				items: [
					"Todo es un archivo, o se presenta como tal: discos, terminales, procesos en /proc.",
					"Es multiusuario. Hasta un portátil tiene usuarios, grupos y permisos.",
					"El texto es la interfaz estable. Las ventanas cambian; las tuberías siguen.",
					"Los procesos nacen, heredan un entorno y mueren con un código de salida."
				]
			},
			{
				kind: "h",
				text: "Dónde corre"
			},
			{
				kind: "p",
				text: "En servidores es el paisaje habitual. En el escritorio convive con Windows y macOS. Android usa el núcleo Linux, pero no el espacio de usuario GNU. También está en routers, televisores y la mayoría de las supercomputadoras."
			},
			{
				kind: "note",
				tone: "warn",
				text: "macOS se parece en la terminal porque desciende de Unix, no porque sea Linux. Varios comandos son BSD y no GNU: las opciones largas y algunos flags cambian. En Windows, el camino habitual para este manual es WSL."
			},
			{
				kind: "h",
				text: "Libre no significa «sin mantenimiento»"
			},
			{
				kind: "p",
				text: "El núcleo se publica bajo la GPL: puedes estudiarlo, modificarlo y redistribuirlo, con la obligación de compartir esas modificaciones si distribuyes el resultado. Las distros añaden sus propias licencias, repositorios y, a veces, firmware o controladores que no son libres. «Linux» no garantiza que todo lo que arranca en la máquina sea software libre."
			}
		]
	},
	{
		id: "terminal",
		title: "El terminal",
		name: "TERMINAL",
		section: "1",
		group: "manual",
		blurb: "Terminal, emulador, consola y shell no son sinónimos. El prompt es la frontera entre tú y el sistema.",
		related: [
			"shell",
			"comandos",
			"archivos"
		],
		blocks: [
			{
				kind: "h",
				text: "Cuatro nombres"
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Terminal",
						v: "Históricamente, el aparato. Hoy, la sesión de texto."
					},
					{
						k: "Emulador",
						v: "La ventana: GNOME Terminal, Kitty, Alacritty, Konsole, xterm."
					},
					{
						k: "Consola",
						v: "Las terminales virtuales del núcleo. Ctrl+Alt+F3 sale del gráfico."
					},
					{
						k: "Shell",
						v: "El programa que lee órdenes: bash, zsh, fish. Bash es el habitual."
					}
				]
			},
			{
				kind: "h",
				text: "Anatomía del prompt"
			},
			{
				kind: "p",
				text: "meow@manual:~/distros$ se lee así: usuario meow, máquina manual, directorio ~/distros, y $ porque no eres root. Si vieras #, la shell está como administrador. ~ es tu carpeta personal, casi siempre /home/meow."
			},
			{
				kind: "h",
				text: "Cómo se escribe una orden"
			},
			{
				kind: "p",
				text: "orden -o --opcion-larga argumento. Las opciones cortas se agrupan: ls -la es ls -l -a. Lo que escribas después de la orden son argumentos. El espacio separa. Si el nombre tiene espacios, va entre comillas."
			},
			{
				kind: "h",
				text: "Teclas que importan"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "Tab",
						desc: "Completa órdenes, rutas y, a veces, opciones."
					},
					{
						cmd: "Ctrl+C",
						desc: "Interrumpe el proceso (SIGINT). En la terminal no es copiar."
					},
					{
						cmd: "Ctrl+Shift+C",
						desc: "Copiar, en muchos emuladores. Pegar suele ser Ctrl+Shift+V."
					},
					{
						cmd: "Ctrl+D",
						desc: "Fin de archivo. En una shell vacía, cierra la sesión."
					},
					{
						cmd: "Ctrl+L",
						desc: "Limpia la pantalla. Equivale a clear."
					},
					{
						cmd: "Ctrl+R",
						desc: "Busca hacia atrás en el historial."
					},
					{
						cmd: "Ctrl+A / Ctrl+E",
						desc: "Inicio y fin de la línea, en el modo emacs de bash."
					},
					{
						cmd: "Ctrl+Z",
						desc: "Suspende el proceso. fg lo devuelve al frente."
					}
				]
			},
			{
				kind: "h",
				text: "Dónde pedir ayuda"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "man ls",
						desc: "El manual de la orden. q sale. /texto busca."
					},
					{
						cmd: "man man",
						desc: "Cómo está organizado el propio manual."
					},
					{
						cmd: "man -k copia",
						desc: "Busca páginas cuya descripción menciona la palabra. Es apropos."
					},
					{
						cmd: "ls --help",
						desc: "Resumen rápido. No todas las órdenes lo tienen igual de completo."
					}
				]
			},
			{
				kind: "kv",
				rows: [
					{
						k: "1",
						v: "Órdenes de usuario: ls, bash, ssh."
					},
					{
						k: "5",
						v: "Formatos de archivo: fstab, os-release, passwd."
					},
					{
						k: "7",
						v: "Conceptos: hier, signal, operator."
					},
					{
						k: "8",
						v: "Administración: systemctl, mount, useradd."
					}
				]
			},
			{
				kind: "note",
				tone: "tip",
				text: "man 5 passwd y man 1 passwd son páginas distintas. El número elige la sección cuando el nombre se repite."
			}
		]
	},
	{
		id: "elegir",
		title: "Elegir distribución",
		name: "ELEGIR",
		section: "7",
		group: "manual",
		blurb: "No hay una distro correcta. Hay un compromiso entre novedad, estabilidad, aprendizaje y para qué es la máquina.",
		related: [
			"ubuntu",
			"debian",
			"fedora",
			"arch",
			"redhat"
		],
		blocks: [
			{
				kind: "p",
				text: "Todas las de este manual pueden dejarte un escritorio y una terminal. Cambian el ritmo de las actualizaciones, quién empaqueta el software, qué tan cerca estás del escritorio «de fábrica» del entorno gráfico, y cuánta configuración viene hecha."
			},
			{
				kind: "h",
				text: "Una frase por familia"
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Ubuntu",
						v: "La más documentada para escritorio. Apt y GNOME con identidad propia."
					},
					{
						k: "Linux Mint",
						v: "Escritorio clásico sobre Ubuntu LTS, pensado para quien viene de Windows."
					},
					{
						k: "Debian",
						v: "Base estable y sobria. Muchas otras distros se construyen encima."
					},
					{
						k: "Fedora",
						v: "Lo reciente de GNOME, Wayland y SELinux, cerca de Red Hat."
					},
					{
						k: "Red Hat",
						v: "Empresa y servidores de vida larga. La estación de trabajo usa GNOME."
					},
					{
						k: "openSUSE",
						v: "YaST para administrar, zypper para paquetes, KDE muy cuidado."
					},
					{
						k: "Arch",
						v: "Rolling release. Tú montas el sistema. El wiki es parte del producto."
					},
					{
						k: "Alpine",
						v: "Mínima, musl y OpenRC. Brilla en contenedores, no en el portátil de casa."
					}
				]
			},
			{
				kind: "h",
				text: "Tres preguntas"
			},
			{
				kind: "ul",
				items: [
					"¿Quieres que arranque usable el primer día, o quieres instalar cada pieza?",
					"¿Prefieres versiones congeladas durante años, o el software de esta semana?",
					"¿La máquina es un escritorio personal, un servidor, o una imagen de contenedor?"
				]
			},
			{
				kind: "note",
				tone: "warn",
				text: "Cambiar de distro no te enseña Linux más rápido que usar una con atención. Los comandos de archivos, procesos y texto son los mismos. Lo que cambia es el gestor de paquetes, el instalador y el escritorio por defecto."
			}
		]
	},
	{
		id: "archivos",
		title: "Jerarquía de archivos",
		name: "HIER",
		section: "7",
		group: "sistema",
		blurb: "Una sola raíz, /, y un mapa bastante estable. La página real del sistema se llama hier(7).",
		related: [
			"permisos",
			"comandos",
			"terminal"
		],
		blocks: [
			{
				kind: "p",
				text: "No hay C: ni D:. Hay un árbol que empieza en /. Un disco nuevo se monta en alguna carpeta de ese árbol, por ejemplo /mnt/datos. Las rutas absolutas empiezan por /. Las relativas dependen de dónde estás."
			},
			{
				kind: "h",
				text: "El mapa corto"
			},
			{
				kind: "kv",
				rows: [
					{
						k: "/bin, /usr/bin",
						v: "Órdenes. Hoy casi todo vive en /usr y /bin es un enlace."
					},
					{
						k: "/etc",
						v: "Configuración del sistema. Texto, no un registro opaco."
					},
					{
						k: "/home",
						v: "Carpetas personales. La tuya es ~."
					},
					{
						k: "/root",
						v: "Casa del administrador. No es lo mismo que /."
					},
					{
						k: "/tmp",
						v: "Temporal. Se vacía. No guardes nada que quieras conservar."
					},
					{
						k: "/var",
						v: "Datos que cambian: logs en /var/log, cachés, colas."
					},
					{
						k: "/proc y /sys",
						v: "Ventanas al núcleo. No son discos de verdad."
					},
					{
						k: "/dev",
						v: "Dispositivos: discos, terminales, null."
					},
					{
						k: "/opt, /usr/local",
						v: "Software aparte del que trae la distro."
					}
				]
			},
			{
				kind: "h",
				text: "Rutas"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "pwd",
						desc: "Imprime el directorio actual."
					},
					{
						cmd: "cd /etc",
						desc: "Entra con ruta absoluta."
					},
					{
						cmd: "cd ..",
						desc: "Sube un nivel. . es el directorio actual."
					},
					{
						cmd: "cd",
						desc: "Sin argumentos, vuelve a ~."
					},
					{
						cmd: "cd -",
						desc: "Vuelve al directorio anterior."
					},
					{
						cmd: "ls -la ~",
						desc: "Lista tu casa, incluidos los ocultos (empiezan por punto)."
					}
				]
			},
			{
				kind: "h",
				text: "Espacio"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "df -h",
						desc: "Espacio libre por sistema de archivos, en unidades legibles."
					},
					{
						cmd: "du -sh *",
						desc: "Cuánto ocupa cada cosa del directorio actual."
					},
					{
						cmd: "lsblk",
						desc: "Discos y particiones, en árbol."
					}
				]
			},
			{
				kind: "note",
				tone: "tip",
				text: "Los nombres distinguen mayúsculas. Archivo y archivo son dos ficheros. Evita espacios y acentos en lo que vayan a manejar los scripts."
			}
		]
	},
	{
		id: "permisos",
		title: "Permisos y usuarios",
		name: "CHMOD",
		section: "1",
		group: "sistema",
		blurb: "Cada archivo tiene dueño, grupo y un modo de nueve bits. root no es un atajo: es otra identidad.",
		related: [
			"archivos",
			"shell",
			"paquetes"
		],
		blocks: [
			{
				kind: "p",
				text: "ls -l empieza con algo como -rw-r--r--. El primer carácter es el tipo (- archivo, d directorio, l enlace). Luego tres grupos: dueño, grupo, resto. r leer, w escribir, x ejecutar. En un directorio, x significa poder entrar."
			},
			{
				kind: "h",
				text: "El número"
			},
			{
				kind: "p",
				text: "r vale 4, w vale 2, x vale 1. Se suman por grupo. 644 es rw-r--r--: el dueño lee y escribe, los demás solo leen. 755 es rwxr-xr-x: todos pueden ejecutarlo, solo el dueño lo modifica. 600 es un secreto: solo el dueño lee y escribe."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "chmod 644 notas.txt",
						desc: "Fija el modo en octal."
					},
					{
						cmd: "chmod u+x script.sh",
						desc: "Añade ejecución solo al dueño."
					},
					{
						cmd: "chown meow:meow archivo",
						desc: "Cambia dueño y grupo. Suele exigir sudo."
					},
					{
						cmd: "id",
						desc: "Tu uid, gid y grupos."
					},
					{
						cmd: "sudo orden",
						desc: "Ejecuta esa orden como root, si la política lo permite."
					},
					{
						cmd: "su -",
						desc: "Abre una sesión de login de root. No todas las distros le ponen contraseña."
					}
				]
			},
			{
				kind: "h",
				text: "sudo no es decoración"
			},
			{
				kind: "p",
				text: "sudo pregunta tu contraseña, no la de root, y durante unos minutos no vuelve a pedirla en esa terminal. Quien está en el grupo sudo (Ubuntu, Debian) o wheel (Fedora, Arch, RHEL) puede administrar. El resto del sistema no debería vivir dentro de sudo."
			},
			{
				kind: "note",
				tone: "warn",
				text: "chmod 777 y curl … | sudo bash son dos formas rápidas de arrepentirse. El primero abre el archivo a todo el mundo. El segundo ejecuta como root un texto que acabas de bajar."
			}
		]
	},
	{
		id: "comandos",
		title: "Catálogo de comandos",
		name: "COMANDOS",
		section: "1",
		group: "sistema",
		blurb: "Las órdenes que se repiten en cualquier distro. El gestor de paquetes no: ese cambia, y tiene página propia.",
		related: [
			"texto",
			"procesos",
			"archivos",
			"paquetes"
		],
		blocks: [
			{
				kind: "h",
				text: "Moverse y mirar"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "pwd",
						desc: "Dónde estás."
					},
					{
						cmd: "ls",
						desc: "Nombres del directorio."
					},
					{
						cmd: "ls -la",
						desc: "Largo, con ocultos, tamaños y permisos."
					},
					{
						cmd: "tree -L 2",
						desc: "Árbol, si el paquete tree está instalado."
					},
					{
						cmd: "file foto.jpg",
						desc: "Qué es, mirando el contenido y no solo la extensión."
					},
					{
						cmd: "stat archivo",
						desc: "Tamaño, fechas, inode y modo."
					}
				]
			},
			{
				kind: "h",
				text: "Crear y borrar"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "mkdir proyectos",
						desc: "Crea un directorio."
					},
					{
						cmd: "mkdir -p a/b/c",
						desc: "Crea toda la ruta de una vez."
					},
					{
						cmd: "touch notas.txt",
						desc: "Crea un archivo vacío o le actualiza la fecha."
					},
					{
						cmd: "cp origen destino",
						desc: "Copia. Con -r, copia directorios."
					},
					{
						cmd: "mv origen destino",
						desc: "Mueve o renombra. No hay deshacer."
					},
					{
						cmd: "rm archivo",
						desc: "Borra. No pasa por una papelera."
					},
					{
						cmd: "rm -r carpeta",
						desc: "Borra el árbol. Revísalo antes de añadir -f."
					},
					{
						cmd: "ln -s /ruta/real enlace",
						desc: "Enlace simbólico: un acceso directo."
					}
				]
			},
			{
				kind: "h",
				text: "Leer texto"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "cat archivo",
						desc: "Vuelca el archivo entero. Bien para cosas cortas."
					},
					{
						cmd: "less archivo",
						desc: "Paginador. q sale, / busca. Mejor que cat en logs."
					},
					{
						cmd: "head -n 20 archivo",
						desc: "Las primeras líneas."
					},
					{
						cmd: "tail -n 50 archivo",
						desc: "Las últimas."
					},
					{
						cmd: "tail -f /var/log/syslog",
						desc: "Sigue el archivo mientras crece. Ctrl+C corta."
					}
				]
			},
			{
				kind: "h",
				text: "Encontrar"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "which bash",
						desc: "Qué binario ejecutaría la shell."
					},
					{
						cmd: "type ls",
						desc: "Si es orden externa, alias o función."
					},
					{
						cmd: "find . -name '*.conf'",
						desc: "Busca por nombre desde aquí."
					},
					{
						cmd: "find . -type d -name src",
						desc: "Solo directorios."
					}
				]
			},
			{
				kind: "h",
				text: "Disco y copias"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "df -h",
						desc: "Espacio libre por sistema de archivos."
					},
					{
						cmd: "du -sh *",
						desc: "Cuánto ocupa cada cosa del directorio."
					},
					{
						cmd: "lsblk",
						desc: "Discos y particiones, en árbol."
					},
					{
						cmd: "findmnt",
						desc: "Qué hay montado y dónde."
					},
					{
						cmd: "mount",
						desc: "Lista montajes. Montar un disco pide la ruta y, a menudo, sudo."
					},
					{
						cmd: "rsync -av --dry-run origen/ destino/",
						desc: "Muestra qué copiaría. Sin --dry-run, copia de verdad."
					}
				]
			},
			{
				kind: "h",
				text: "Comprimir"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "tar -czf copia.tar.gz carpeta",
						desc: "Empaqueta y comprime con gzip."
					},
					{
						cmd: "tar -xzf copia.tar.gz",
						desc: "Extrae ese archivo."
					},
					{
						cmd: "tar -tf copia.tar.gz",
						desc: "Lista el contenido sin extraer."
					},
					{
						cmd: "gzip archivo",
						desc: "Comprime un archivo y le pone .gz."
					},
					{
						cmd: "zip -r paquete.zip carpeta",
						desc: "Zip, si el paquete zip está instalado."
					},
					{
						cmd: "unzip paquete.zip",
						desc: "Extrae el zip en el directorio actual."
					}
				]
			},
			{
				kind: "h",
				text: "Sesión y sistema"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "whoami",
						desc: "Tu usuario."
					},
					{
						cmd: "id",
						desc: "uid, gid y grupos."
					},
					{
						cmd: "groups",
						desc: "Solo los grupos."
					},
					{
						cmd: "w",
						desc: "Quién tiene sesión y qué está corriendo."
					},
					{
						cmd: "uptime",
						desc: "Tiempo encendido y carga."
					},
					{
						cmd: "free -h",
						desc: "Memoria, en unidades legibles."
					},
					{
						cmd: "uname -a",
						desc: "Núcleo y arquitectura."
					},
					{
						cmd: "hostnamectl",
						desc: "Nombre de la máquina, sistema y chasis. Lo da systemd."
					},
					{
						cmd: "timedatectl",
						desc: "Hora y zona. También de systemd."
					},
					{
						cmd: "lscpu",
						desc: "El procesador."
					},
					{
						cmd: "lsmod",
						desc: "Módulos del núcleo cargados."
					}
				]
			},
			{
				kind: "h",
				text: "Texto del día a día"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "diff -u viejo nuevo",
						desc: "Qué cambió, en formato unificado."
					},
					{
						cmd: "tee archivo",
						desc: "Copia la entrada a un archivo y también a la pantalla."
					},
					{
						cmd: "tr 'a-z' 'A-Z'",
						desc: "Traduce caracteres. Lee de la entrada, no de un archivo."
					},
					{
						cmd: "xargs",
						desc: "Convierte líneas en argumentos de otra orden."
					},
					{
						cmd: "basename /ruta/archivo.txt",
						desc: "Solo el nombre, sin directorios."
					},
					{
						cmd: "dirname /ruta/archivo.txt",
						desc: "Solo el directorio."
					},
					{
						cmd: "realpath archivo",
						desc: "La ruta absoluta, siguiendo enlaces."
					},
					{
						cmd: "nl archivo",
						desc: "Numera las líneas."
					}
				]
			},
			{
				kind: "h",
				text: "La shell misma"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "history",
						desc: "Las órdenes de esta sesión, numeradas."
					},
					{
						cmd: "!!",
						desc: "Repite la última. sudo !! la repite como administrador."
					},
					{
						cmd: "alias ll='ls -la'",
						desc: "Un atajo. Para dejarlo, va en ~/.bashrc."
					},
					{
						cmd: "env",
						desc: "Variables de entorno."
					},
					{
						cmd: "export EDITOR=nano",
						desc: "Deja una variable para los procesos hijos."
					},
					{
						cmd: "type ls",
						desc: "Si es binario, alias o función."
					}
				]
			},
			{
				kind: "note",
				tone: "tip",
				text: "El gestor de paquetes no está en esta lista: cambia con la distro. Cada página de distribución tiene las órdenes propias, y un botón para ensayarlas en una consola que no toca tu máquina. rm y mv tampoco preguntan: mira el destino antes."
			}
		]
	},
	{
		id: "texto",
		title: "Texto y tuberías",
		name: "GREP",
		section: "1",
		group: "sistema",
		blurb: "La shell vale porque los programas se hablan por texto. La tubería es ese acuerdo.",
		related: [
			"comandos",
			"shell",
			"terminal"
		],
		blocks: [
			{
				kind: "p",
				text: "Cada proceso tiene una entrada estándar (stdin), una salida (stdout) y una salida de errores (stderr). | conecta el stdout de la izquierda con el stdin de la derecha. > escribe stdout en un archivo y lo vacía antes. >> añade al final. 2> separa los errores."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "ls -la > lista.txt",
						desc: "Guarda la lista. El archivo queda reemplazado."
					},
					{
						cmd: "echo hola >> notas.txt",
						desc: "Añade una línea."
					},
					{
						cmd: "ls /no-existe 2> errores.txt",
						desc: "El aviso va al archivo; la pantalla queda limpia."
					},
					{
						cmd: "dmesg | less",
						desc: "Página una salida larga."
					},
					{
						cmd: "grep -Rni 'Listen' /etc",
						desc: "Busca texto, recursivo, con número de línea, sin mirar mayúsculas."
					},
					{
						cmd: "grep -v '^#' archivo",
						desc: "Quita las líneas que empiezan por #."
					},
					{
						cmd: "wc -l archivo",
						desc: "Cuenta líneas."
					},
					{
						cmd: "sort lista | uniq -c",
						desc: "Agrupa repetidos y los cuenta. uniq exige entrada ordenada."
					},
					{
						cmd: "cut -d: -f1 /etc/passwd",
						desc: "El primer campo, separando por dos puntos."
					}
				]
			},
			{
				kind: "h",
				text: "sed y awk, lo justo"
			},
			{
				kind: "p",
				text: "sed edita un flujo línea a línea. awk trata columnas. No hace falta dominarlos para vivir en la terminal, pero estas dos formas aparecen todo el tiempo."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "sed 's/foo/bar/g' archivo",
						desc: "Sustituye en la salida. No toca el archivo."
					},
					{
						cmd: "sed -i.bak 's/foo/bar/g' archivo",
						desc: "Edita en el sitio y deja una copia .bak. El -i cambia entre GNU y BSD."
					},
					{
						cmd: "awk '{print $1}' archivo",
						desc: "Imprime la primera columna, separada por espacios."
					}
				]
			},
			{
				kind: "note",
				tone: "warn",
				text: "Un | no es un archivo. Si la orden de la derecha no lee stdin y solo mira sus argumentos, la tubería no hace lo que esperas. grep y less sí leen stdin; rm no."
			}
		]
	},
	{
		id: "procesos",
		title: "Procesos",
		name: "PS",
		section: "1",
		group: "sistema",
		blurb: "Un proceso es un programa en marcha, con pid, dueño y un padre. Matarlo es enviar una señal, no borrarlo.",
		related: [
			"permisos",
			"shell",
			"redhat"
		],
		blocks: [
			{
				kind: "cmds",
				items: [
					{
						cmd: "ps aux",
						desc: "Foto de los procesos. aux es el estilo BSD, muy usado."
					},
					{
						cmd: "ps -ef",
						desc: "La misma idea, al estilo System V."
					},
					{
						cmd: "top",
						desc: "Vista viva. q sale. htop es más cómodo si está instalado."
					},
					{
						cmd: "pstree -p",
						desc: "Quién es hijo de quién."
					},
					{
						cmd: "jobs",
						desc: "Tareas de esta shell, en segundo plano o suspendidas."
					},
					{
						cmd: "fg",
						desc: "Trae al frente la última tarea suspendida."
					},
					{
						cmd: "comando &",
						desc: "Lo arranca en segundo plano. La shell no espera."
					}
				]
			},
			{
				kind: "h",
				text: "Señales"
			},
			{
				kind: "kv",
				rows: [
					{
						k: "SIGTERM 15",
						v: "La educada. Pide que termine. Es la de kill sin número."
					},
					{
						k: "SIGINT 2",
						v: "La de Ctrl+C."
					},
					{
						k: "SIGKILL 9",
						v: "El núcleo lo corta ya. No da tiempo a guardar nada."
					},
					{
						k: "SIGHUP 1",
						v: "La terminal se cerró. Muchos demonios la usan para releer la config."
					}
				]
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "kill PID",
						desc: "Manda TERM a ese número."
					},
					{
						cmd: "kill -9 PID",
						desc: "KILL. Úsalo cuando TERM no bastó, no como costumbre."
					},
					{
						cmd: "killall nombre",
						desc: "Por nombre de proceso. Confirma que es el que crees."
					}
				]
			},
			{
				kind: "h",
				text: "systemd, la versión corta"
			},
			{
				kind: "p",
				text: "En Ubuntu, Debian, Fedora, Arch, RHEL, openSUSE y Mint, los servicios de fondo los lleva systemd. Alpine no: allí es OpenRC. Una unidad es un servicio, un montaje, un temporizador."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "systemctl status ssh",
						desc: "Si está activo, y las últimas líneas de log."
					},
					{
						cmd: "systemctl --user status",
						desc: "Unidades de tu sesión, no del sistema."
					},
					{
						cmd: "sudo systemctl restart nginx",
						desc: "Reinicia un servicio. enable lo deja al arranque."
					},
					{
						cmd: "journalctl -u nginx -e",
						desc: "El registro de esa unidad. -e salta al final."
					}
				]
			},
			{
				kind: "note",
				tone: "warn",
				text: "systemctl enable no arranca el servicio ahora mismo: lo programa para el próximo arranque. start lo arranca ahora. enable --now hace las dos cosas."
			}
		]
	},
	{
		id: "red",
		title: "Red y SSH",
		name: "SSH",
		section: "1",
		group: "sistema",
		blurb: "Ver la interfaz, probar un camino y entrar a otra máquina. Lo mínimo antes de abrir un puerto al mundo.",
		related: [
			"procesos",
			"permisos",
			"paquetes"
		],
		blocks: [
			{
				kind: "h",
				text: "En esta máquina"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "ip a",
						desc: "Interfaces y direcciones. ifconfig es el antepasado."
					},
					{
						cmd: "ip r",
						desc: "La tabla de rutas. Mira la línea default."
					},
					{
						cmd: "ping -c 4 1.1.1.1",
						desc: "Cuatro ecos. Si el nombre falla y la IP no, el problema es DNS."
					},
					{
						cmd: "resolvectl status",
						desc: "Qué DNS usa systemd-resolved, cuando la distro lo trae."
					},
					{
						cmd: "ss -tulpn",
						desc: "Quién escucha, en qué puerto. Puede pedir sudo para ver el proceso."
					}
				]
			},
			{
				kind: "h",
				text: "Hablar con otra máquina"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "curl -I https://ejemplo.com",
						desc: "Solo las cabeceras HTTP."
					},
					{
						cmd: "curl -fsSL URL -o archivo",
						desc: "Descarga. No lo pipes a un shell sin leerlo."
					},
					{
						cmd: "ssh meow@servidor",
						desc: "Sesión remota. La primera vez pide confirmar la clave del host."
					},
					{
						cmd: "ssh -p 2222 meow@servidor",
						desc: "Si el SSH no está en el puerto 22."
					},
					{
						cmd: "scp archivo meow@servidor:~",
						desc: "Copia un archivo por SSH."
					},
					{
						cmd: "scp -r carpeta meow@servidor:~/bak",
						desc: "Copia un directorio."
					}
				]
			},
			{
				kind: "p",
				text: "La identidad cómoda es una clave, no una contraseña repetida. ssh-keygen crea el par en ~/.ssh/. La pública (extension .pub) se instala en el servidor, en ~/.ssh/authorized_keys. La privada no se copia a ningún sitio."
			},
			{
				kind: "cmds",
				items: [{
					cmd: "ssh-keygen -t ed25519",
					desc: "Crea una clave moderna. La frase de paso no es opcional si la máquina se mueve."
				}, {
					cmd: "ssh-copy-id meow@servidor",
					desc: "Instala tu pública en el servidor."
				}]
			},
			{
				kind: "note",
				tone: "tip",
				text: "rsync -av --dry-run origen/ destino/ enseña qué copiaría, sin copiar. Quitar --dry-run lo hace de verdad. La barra final en origen cambia el significado: copia el contenido, no la carpeta."
			}
		]
	},
	{
		id: "paquetes",
		title: "Paquetes",
		name: "PAQUETES",
		section: "8",
		group: "sistema",
		blurb: "La distro no se administra bajando instaladores. Se administra con el gestor de su familia.",
		related: [
			"ubuntu",
			"fedora",
			"arch",
			"alpine"
		],
		blocks: [
			{
				kind: "p",
				text: "Un paquete es un archivo más metadatos: versión, dependencias y archivos que posee. El gestor resuelve el árbol, lo descarga de los repositorios de la distro y lo registra. Mezclar instaladores sueltos con el gestor es la forma habitual de dejar el sistema a medias. En cada distro, Practicar consola abre un prompt de esa familia: acepta su gestor y rechaza el de las otras."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Debian, Ubuntu, Mint",
						v: "apt por encima de dpkg."
					},
					{
						k: "Fedora, RHEL",
						v: "dnf por encima de rpm. yum es el nombre viejo."
					},
					{
						k: "Arch",
						v: "pacman. El AUR no es un repositorio oficial."
					},
					{
						k: "openSUSE",
						v: "zypper por encima de rpm."
					},
					{
						k: "Alpine",
						v: "apk. Otra libc, otro mundo de binarios."
					}
				]
			},
			{
				kind: "h",
				text: "El mismo gesto, cinco sintaxis"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "sudo apt update && sudo apt upgrade",
						desc: "Refresca índices y aplica actualizaciones en la familia Debian."
					},
					{
						cmd: "sudo dnf upgrade",
						desc: "Actualiza en Fedora y RHEL. dnf ya refresca metadatos."
					},
					{
						cmd: "sudo pacman -Syu",
						desc: "Sincroniza y actualiza Arch. El sistema se mueve entero."
					},
					{
						cmd: "sudo zypper update",
						desc: "Actualiza paquetes en Leap. En Tumbleweed el gesto es zypper dup."
					},
					{
						cmd: "sudo apk update && sudo apk upgrade",
						desc: "Índices y actualización en Alpine."
					}
				]
			},
			{
				kind: "h",
				text: "Flatpak, Snap y el paquete nativo"
			},
			{
				kind: "p",
				text: "Flatpak y Snap empaquetan la aplicación con más de su entorno, y se actualizan por otro canal. Ubuntu empuja Snap, incluso para algunos programas que parecen «del sistema». Linux Mint lo desactiva. Fedora se lleva mejor con Flatpak. El paquete nativo sigue siendo el que mejor se integra con la versión de bibliotecas de esa distro."
			},
			{
				kind: "note",
				tone: "warn",
				text: "En Arch, pacman -Sy sin la u deja los índices por delante de los paquetes instalados. La siguiente instalación puede mezclar versiones y romper dependencias. El comando normal es pacman -Syu."
			}
		]
	},
	{
		id: "shell",
		title: "La shell",
		name: "BASH",
		section: "1",
		group: "sistema",
		blurb: "Bash no es solo el prompt. Es un lenguaje pequeño para repetir sin equivocarte de memoria.",
		related: [
			"terminal",
			"texto",
			"permisos"
		],
		blocks: [
			{
				kind: "p",
				text: "Un script es un archivo de texto con permiso de ejecución, o pasado como argumento a bash. La primera línea, el shebang, dice quién debe interpretarlo."
			},
			{
				kind: "pre",
				text: "#!/usr/bin/env bash\nset -euo pipefail\n\nnombre=\"$1\"\nif [[ -z \"$nombre\" ]]; then\n  echo \"uso: $0 archivo\" >&2\n  exit 1\nfi\n\nfor n in {1..3}; do\n  echo \"paso $n: $nombre\"\ndone"
			},
			{
				kind: "h",
				text: "Lo que ese ejemplo ya usa"
			},
			{
				kind: "ul",
				items: [
					"set -euo pipefail: sal ante un error, ante una variable vacía, y ante un fallo dentro de una tubería.",
					"$1 es el primer argumento. $0 es el nombre del script.",
					"Las comillas dobles conservan el valor y evitan que un espacio parta el argumento. Las simples no expanden variables.",
					"[[ ]] es la prueba de bash. [ ] es la antigua, más frágil.",
					"exit 1 avisa al que llamó que algo falló. 0 es éxito. $? guarda el código de la última orden."
				]
			},
			{
				kind: "h",
				text: "Entorno"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "echo \"$PATH\"",
						desc: "Dónde busca la shell los ejecutables, en orden."
					},
					{
						cmd: "export EDITOR=nano",
						desc: "Deja una variable para los procesos hijos."
					},
					{
						cmd: "alias ll='ls -la'",
						desc: "Un atajo de esta sesión. Para siempre, va en ~/.bashrc."
					},
					{
						cmd: "source ~/.bashrc",
						desc: "Vuelve a leer la configuración sin cerrar la terminal."
					}
				]
			},
			{
				kind: "p",
				text: "~/.bashrc se lee en shells interactivas. ~/.bash_profile o ~/.profile entran en el login. Las distros encadenan uno con otro de formas distintas: si un export «no aplica», mira cuál de los dos se está leyendo."
			},
			{
				kind: "note",
				tone: "tip",
				text: "chmod u+x script.sh y luego ./script.sh. Sin el ./, la shell busca en PATH y no en el directorio actual. Es a propósito."
			}
		]
	},
	{
		id: "graficos",
		title: "Entorno gráfico",
		name: "WAYLAND",
		section: "7",
		group: "sistema",
		blurb: "El escritorio no es el núcleo. Es una pila: sesión, compositor, entorno o gestor de ventanas.",
		related: [
			"ubuntu",
			"fedora",
			"arch",
			"mint"
		],
		blocks: [
			{
				kind: "p",
				text: "Cuando la máquina muestra ventanas, el núcleo sigue debajo (con el controlador de vídeo) y encima hay un compositor. Durante años ese sitio lo ocupó X11, el sistema de ventanas X.Org. Wayland es el reemplazo: el compositor es el servidor, y cada aplicación dibuja en su superficie. En un escritorio nuevo, GNOME y KDE Plasma arrancan en Wayland salvo que elijas la sesión X11."
			},
			{
				kind: "h",
				text: "Piezas"
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Display manager",
						v: "La pantalla de login: GDM, SDDM, LightDM, greetd."
					},
					{
						k: "Entorno (DE)",
						v: "Escritorio completo: panel, ajustes, archivos, sesión."
					},
					{
						k: "Gestor de ventanas",
						v: "Solo coloca ventanas. i3 y sway no traen un escritorio entero."
					},
					{
						k: "Kit de herramientas",
						v: "GTK en GNOME y Xfce. Qt en KDE Plasma."
					}
				]
			},
			{
				kind: "h",
				text: "Escritorios que vas a ver"
			},
			{
				kind: "ul",
				items: [
					"GNOME: una vista de actividades, pocos iconos en el escritorio, búsqueda como lanzador. Fedora lo trae casi sin cambios. Ubuntu lo viste con el tema Yaru y un dock.",
					"KDE Plasma: panel clásico, mucho ajuste visible, bandeja, widgets. Es ciudadano de primera en openSUSE y en el spin de Fedora.",
					"Cinnamon: menú, panel y bandeja al estilo de un escritorio de los años del escritorio tradicional. Lo hace Linux Mint.",
					"Xfce: ligero, paneles y un gestor de archivos claro. Aparece en Xubuntu y como opción sobria en Debian y Alpine.",
					"Sway y Hyprland: mosaico sobre Wayland. Hyprland es común entre quien monta Arch a mano. No son un DE."
				]
			},
			{
				kind: "h",
				text: "Volver al texto"
			},
			{
				kind: "p",
				text: "Ctrl+Alt+F3 abre una consola virtual del núcleo. El gráfico suele quedar en F1 o F2, según la distro. Inicias sesión con tu usuario, trabajas, y vuelves con la tecla de función correspondiente. Sirve cuando el escritorio no arranca y la máquina sí."
			},
			{
				kind: "note",
				tone: "tip",
				text: "echo $XDG_SESSION_TYPE dice wayland o x11 en la sesión actual. No hace falta adivinarlo por el aspecto."
			}
		]
	}
];
var distroPages = [
	{
		id: "ubuntu",
		title: "Ubuntu",
		name: "UBUNTU",
		section: "7",
		group: "distros",
		blurb: "La distribución de Canonical, basada en Debian. Escritorio GNOME con identidad propia y el archivo de ayuda más grande.",
		related: [
			"debian",
			"mint",
			"paquetes",
			"graficos"
		],
		blocks: [
			{
				kind: "p",
				text: "Ubuntu publica dos versiones al año, en abril y octubre. Las de abril de año par son LTS: soporte largo, cinco años en el escritorio estándar. El resto se sostiene nueve meses. Para una máquina de todos los días, la LTS es la decisión aburrida y correcta."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Base",
						v: "Debian. No es Debian: los repositorios y el calendario son de Canonical."
					},
					{
						k: "Paquetes",
						v: "apt y dpkg. Snap viene integrado y Canonical lo empuja."
					},
					{
						k: "Escritorio",
						v: "GNOME con tema Yaru y un dock. No es el GNOME tal cual de Fedora."
					},
					{
						k: "Sesión",
						v: "Wayland por defecto en equipos compatibles. X11 sigue seleccionable."
					},
					{
						k: "Init",
						v: "systemd."
					},
					{
						k: "Seguridad",
						v: "AppArmor, no SELinux."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "lsb_release -a",
						desc: "Versión y nombre en clave, si el paquete está instalado."
					},
					{
						cmd: "cat /etc/os-release",
						desc: "La ficha que leen los scripts. Funciona en casi todas."
					},
					{
						cmd: "sudo apt update",
						desc: "Baja la lista nueva de paquetes. Todavía no instala nada."
					},
					{
						cmd: "sudo apt upgrade",
						desc: "Aplica actualizaciones que no cambian dependencias de golpe."
					},
					{
						cmd: "apt search nginx",
						desc: "Busca en los índices ya descargados."
					},
					{
						cmd: "sudo apt install nginx",
						desc: "Instala el paquete y lo que le haga falta."
					},
					{
						cmd: "apt show nginx",
						desc: "Versión, tamaño y descripción."
					},
					{
						cmd: "sudo apt autoremove",
						desc: "Quita dependencias que ya nadie usa."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de Ubuntu"
			},
			{
				kind: "p",
				text: "Estas no están en Arch, Fedora ni Alpine. La consola de práctica de esta página las acepta y, si las escribes en otra distro, dice que no existen."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "snap list",
						desc: "Snaps instalados. El canal no es apt."
					},
					{
						cmd: "snap find firefox",
						desc: "Busca en la tienda Snap."
					},
					{
						cmd: "sudo snap install firefox",
						desc: "Instala desde Snap, no desde el archivo deb."
					},
					{
						cmd: "sudo snap refresh",
						desc: "Actualiza los snaps, aparte de apt upgrade."
					},
					{
						cmd: "ufw status",
						desc: "Estado del cortafuegos que Ubuntu documenta."
					},
					{
						cmd: "sudo ufw allow 22/tcp",
						desc: "Abre un puerto. Léelo antes de decir que sí."
					},
					{
						cmd: "ubuntu-drivers devices",
						desc: "Controladores adicionales, sobre todo de vídeo."
					},
					{
						cmd: "sudo add-apt-repository ppa:ejemplo/ppa",
						desc: "Añade un archivo personal. No es un gesto de Debian puro."
					},
					{
						cmd: "sudo do-release-upgrade",
						desc: "Salta a la siguiente versión de Ubuntu."
					},
					{
						cmd: "aa-status",
						desc: "Perfiles de AppArmor, la seguridad que usa Ubuntu en vez de SELinux."
					},
					{
						cmd: "pro status",
						desc: "Si la máquina tiene Ubuntu Pro."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "La sesión se llama Ubuntu. La vista de actividades y la búsqueda son de GNOME; el dock a la izquierda y los colores naranja son de Ubuntu. La tienda instala snaps y también debs. Firefox y el propio navegador de la tienda han vivido como snaps: arrancan un poco distintos a un deb y se actualizan por el canal de Snap, no solo con apt."
			},
			{
				kind: "p",
				text: "Si GNOME no te encaja, no hace falta cambiar de familia. Kubuntu trae KDE Plasma, Xubuntu Xfce, Lubuntu LXQt, Ubuntu MATE y Ubuntu Budgie son el mismo archivo base con otro escritorio. Ubuntu Server no instala gráfico. Ubuntu Studio afina el mismo sistema para audio y vídeo."
			},
			{
				kind: "note",
				tone: "tip",
				text: "sudo apt full-upgrade es el que permite cambiar dependencias cuando una actualización LTS lo necesita. upgrade se niega a quitar paquetes. Lee la lista antes de decir que sí."
			},
			{
				kind: "ext",
				label: "Documentación oficial de Ubuntu",
				href: "https://help.ubuntu.com"
			}
		]
	},
	{
		id: "debian",
		title: "Debian",
		name: "DEBIAN",
		section: "7",
		group: "distros",
		blurb: "El proyecto comunitario del que salen Ubuntu y Mint. Estable significa que el software no se mueve hasta el siguiente lanzamiento.",
		related: [
			"ubuntu",
			"mint",
			"paquetes"
		],
		blocks: [
			{
				kind: "p",
				text: "Debian GNU/Linux se organiza en ramas. stable es la que se publica y se mantiene durante años, con parches de seguridad y casi ningún cambio de versión. testing es la cola del próximo stable. unstable, siempre llamada sid, es donde entra el software nuevo. Un escritorio de todos los días vive en stable."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Paquetes",
						v: "apt y dpkg. Snap no viene puesto."
					},
					{
						k: "Escritorio",
						v: "El instalador ofrece GNOME, KDE, Xfce, LXQt, MATE y otros. GNOME es la tarea por defecto."
					},
					{
						k: "Init",
						v: "systemd en el sistema que instala el instalador oficial."
					},
					{
						k: "Ritmo",
						v: "Un stable nuevo, más o menos, cada dos años."
					},
					{
						k: "Contrato",
						v: "El Contrato Social: el sistema libre es el producto, no un adorno."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "cat /etc/debian_version",
						desc: "El número de stable, o el nombre de la rama."
					},
					{
						cmd: "sudo apt update",
						desc: "Refresca índices."
					},
					{
						cmd: "sudo apt full-upgrade",
						desc: "La actualización completa recomendada en Debian."
					},
					{
						cmd: "apt policy nginx",
						desc: "De qué repositorio saldría el paquete."
					},
					{
						cmd: "sudo tasksel",
						desc: "Añade un escritorio u otro conjunto, como en el instalador."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de Debian"
			},
			{
				kind: "p",
				text: "Debian comparte apt con Ubuntu, pero no trae snap ni el salto de versión de Canonical. En la consola de práctica, snap responde que no está."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "apt-cache policy nginx",
						desc: "De qué rama y repositorio sale el candidato."
					},
					{
						cmd: "dpkg -l",
						desc: "Lo que dpkg tiene registrado, con su estado."
					},
					{
						cmd: "dpkg -L bash",
						desc: "Archivos que instaló ese paquete."
					},
					{
						cmd: "sudo aptitude",
						desc: "Frontal alternativo: resuelve conflictos con más preguntas."
					},
					{
						cmd: "apt-file search libssl.so",
						desc: "Qué paquete trae un archivo. Hay que actualizar su índice aparte."
					},
					{
						cmd: "reportbug nginx",
						desc: "Abre un informe de fallo contra el paquete Debian."
					},
					{
						cmd: "cat /etc/debian_version",
						desc: "stable pone un número. testing y sid, el nombre de la rama."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "El GNOME de Debian va más pelado que el de Ubuntu: otro fondo, otras aplicaciones por defecto, sin el dock de Canonical y sin snaps. Quien elige Xfce en el instalador obtiene un escritorio ligero, con panel propio, pensado para que la máquina no se distraiga. El gestor de login suele ser GDM si elegiste GNOME."
			},
			{
				kind: "p",
				text: "El firmware que necesitan algunas tarjetas de red o de vídeo no siempre es libre. Las imágenes oficiales recientes pueden incluir el repositorio non-free-firmware para que el hardware arranque. Eso no convierte el resto del archivo en software privativo."
			},
			{
				kind: "note",
				tone: "warn",
				text: "Mezclar stable con paquetes de testing «solo este programa» es la receta clásica de un Debian que ya no se actualiza limpio. Si necesitas una versión nueva de una aplicación, mira backports antes de cambiar de rama."
			},
			{
				kind: "ext",
				label: "Manuales de Debian",
				href: "https://www.debian.org/doc/"
			}
		]
	},
	{
		id: "fedora",
		title: "Fedora",
		name: "FEDORA",
		section: "7",
		group: "distros",
		blurb: "Donde se prueba lo que luego baja hacia Red Hat. GNOME casi sin retoques, Wayland y SELinux en modo enforcing.",
		related: [
			"redhat",
			"graficos",
			"paquetes"
		],
		blocks: [
			{
				kind: "p",
				text: "Fedora Linux sale cada seis meses, más o menos, y cada versión se mantiene cerca de trece. No es una rolling release: hay un salto de versión, con dnf system-upgrade. El escritorio Workstation es el GNOME del proyecto GNOME, no una variante con dock propio. Si quieres ver cómo se diseñó GNOME este año, Fedora es el sitio."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Paquetes",
						v: "dnf y rpm. Flatpak encaja bien para aplicaciones de escritorio."
					},
					{
						k: "Escritorio",
						v: "Workstation: GNOME. Spins oficiales: KDE, Xfce, Sway y otros."
					},
					{
						k: "Sesión",
						v: "Wayland por defecto."
					},
					{
						k: "Init",
						v: "systemd. El proyecto está muy cerca de su desarrollo."
					},
					{
						k: "Seguridad",
						v: "SELinux en enforcing. No lo desactives como primer reflejo."
					},
					{
						k: "Inmutables",
						v: "Silverblue (GNOME) y Kinoite (KDE) actualizan una imagen, no paquetes sueltos."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "cat /etc/fedora-release",
						desc: "El número de versión."
					},
					{
						cmd: "sudo dnf upgrade",
						desc: "Actualiza el sistema."
					},
					{
						cmd: "sudo dnf install htop",
						desc: "Instala desde los repos de Fedora."
					},
					{
						cmd: "dnf search htop",
						desc: "Busca."
					},
					{
						cmd: "dnf info htop",
						desc: "Ficha del paquete."
					},
					{
						cmd: "getenforce",
						desc: "Debe decir Enforcing."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de Fedora"
			},
			{
				kind: "p",
				text: "No hay apt ni pacman. dnf y SELinux son el paisaje. La consola de práctica de Fedora rechaza los gestores de las otras familias."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "dnf group list",
						desc: "Entornos de escritorio empaquetados como grupo."
					},
					{
						cmd: "sudo dnf group install 'KDE Plasma Workspaces'",
						desc: "Instala un spin sin cambiar de ISO."
					},
					{
						cmd: "rpm -q bash",
						desc: "Pregunta al formato rpm, por debajo de dnf."
					},
					{
						cmd: "sudo dnf system-upgrade download",
						desc: "Prepara el salto a la siguiente versión de Fedora."
					},
					{
						cmd: "flatpak remotes",
						desc: "Tiendas Flatpak. Flathub se añade aparte, no viene impuesto."
					},
					{
						cmd: "rpm-ostree status",
						desc: "En Silverblue y Kinoite. En la Fedora clásica no es el gestor del día a día."
					},
					{
						cmd: "ls -Z /etc",
						desc: "Contextos de SELinux, la columna extra."
					},
					{
						cmd: "sudo setenforce 0",
						desc: "Apaga la política hasta reiniciar. No es el arreglo."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "Abres la vista de actividades, escribes el nombre de la aplicación y no hay un menú de inicio clásico. Los ajustes del sistema son los de GNOME, sin una capa gruesa de la distro encima. El software de la tienda puede ofrecer la versión Fedora y, si lo configuraste, la de Flatpak (Flathub)."
			},
			{
				kind: "p",
				text: "Códecs restringidos y el controlador de NVIDIA no están en el repositorio legal de Fedora. RPM Fusion es el repositorio de terceros que la comunidad usa para eso. Es una decisión de licencias, no un descuido."
			},
			{
				kind: "note",
				tone: "warn",
				text: "Si un programa no puede leer un archivo y los permisos de Unix parecen correctos, mira SELinux: ausearch o journalctl, y el contexto con ls -Z. setenforce 0 apaga la política hasta el reinicio y no arregla la causa."
			},
			{
				kind: "ext",
				label: "Documentación de Fedora",
				href: "https://docs.fedoraproject.org"
			}
		]
	},
	{
		id: "arch",
		title: "Arch Linux",
		name: "ARCH",
		section: "7",
		group: "distros",
		blurb: "Rolling release y KISS práctico: el sistema base es poco, y el wiki explica el resto. No trae escritorio hasta que lo instalas.",
		related: [
			"arch-instalacion",
			"graficos",
			"paquetes",
			"elegir"
		],
		blocks: [
			{
				kind: "p",
				text: "Arch no tiene versiones con nombre. El medio de instalación es una foto de un día, y a partir de ahí el sistema se actualiza seguido con pacman -Syu. Lo que no actualizas durante meses no «se queda estable»: se queda atrás, y el salto se hace más brusco."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Paquetes",
						v: "pacman. El AUR es un sitio de recetas, mantenido por usuarios, no por Arch."
					},
					{
						k: "Escritorio",
						v: "Ninguno. GNOME, Plasma, Xfce, Sway o Hyprland se instalan igual de explícitos."
					},
					{
						k: "Instalador",
						v: "A mano, o con archinstall. Los dos caminos están en Instalar Arch."
					},
					{
						k: "Init",
						v: "systemd."
					},
					{
						k: "Documentación",
						v: "La ArchWiki. Sirve aunque no uses Arch."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "sudo pacman -Syu",
						desc: "Sincroniza bases y actualiza todo. Es el mantenimiento normal."
					},
					{
						cmd: "pacman -Ss firefox",
						desc: "Busca en los repos oficiales."
					},
					{
						cmd: "sudo pacman -S firefox",
						desc: "Instala."
					},
					{
						cmd: "sudo pacman -Rns firefox",
						desc: "Quita el paquete y las dependencias que quedaron huérfanas."
					},
					{
						cmd: "pacman -Qe",
						desc: "Lo que instalaste tú, no las dependencias."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de Arch"
			},
			{
				kind: "p",
				text: "pacman no existe en las otras consolas de este manual. yay y paru tampoco vienen instalados: si los escribes aquí, la práctica te dice que no están."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "pacman -Qi bash",
						desc: "Ficha de un paquete ya instalado."
					},
					{
						cmd: "pacman -F nombre.so",
						desc: "Qué paquete oficial trae ese archivo. Puede pedir sincronizar el índice."
					},
					{
						cmd: "sudo pacman -Rns paquete",
						desc: "Quita el paquete y las dependencias que se quedaron huérfanas."
					},
					{
						cmd: "makepkg -si",
						desc: "Construye un PKGBUILD del directorio actual y lo instala."
					},
					{
						cmd: "sudo pacman-key --refresh-keys",
						desc: "Actualiza las firmas de los repositorios."
					},
					{
						cmd: "yay -S paquete",
						desc: "Un helper del AUR. No es parte de Arch y no está en la consola base."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "Hasta que instalas un display manager y un entorno, Arch arranca en consola. Un Plasma mínimo de verdad no es un paquete suelto: es un grupo, más una sesión gráfica."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "sudo pacman -S plasma-meta sddm",
						desc: "KDE Plasma y su pantalla de login."
					},
					{
						cmd: "sudo systemctl enable sddm",
						desc: "Entra al gráfico en el próximo arranque."
					},
					{
						cmd: "sudo pacman -S gnome gdm",
						desc: "La otra puerta habitual. enable gdm, no los dos a la vez."
					}
				]
			},
			{
				kind: "p",
				text: "Hyprland y Sway se ven mucho en Arch porque la distro no te empuja un escritorio. Eso no los hace «el escritorio de Arch». Son elecciones tuyas, con su propia configuración en archivos de texto."
			},
			{
				kind: "note",
				tone: "warn",
				text: "Un helper del AUR (yay, paru) ejecuta PKGBUILDs escritos por desconocidos. Léelos antes. No hace falta AUR para tener un escritorio."
			},
			{
				kind: "ext",
				label: "ArchWiki",
				href: "https://wiki.archlinux.org"
			}
		]
	},
	{
		id: "arch-instalacion",
		title: "Instalar Arch",
		name: "ARCHINST",
		section: "8",
		group: "distros",
		blurb: "Guía base para dejar Arch arrancando: la instalación clásica, orden por orden, y el menú archinstall que viene en la misma ISO.",
		related: [
			"arch",
			"graficos",
			"paquetes"
		],
		blocks: [
			{
				kind: "p",
				text: "Las dos vías salen de la misma imagen oficial, arrancada desde un USB. En la ISO eres root y la shell es zsh: no hace falta sudo. Lo que instales con pacstrap es el sistema nuevo, montado en /mnt. archinstall escribe ese sistema por ti; la vía manual es la misma receta, visible."
			},
			{
				kind: "note",
				tone: "warn",
				text: "Formatear el disco equivocado borra lo que hubiera. Haz el primer intento en una máquina virtual, o desconecta los discos que no quieras tocar. Esta guía asume UEFI. Si cat /sys/firmware/efi/fw_platform_size no imprime nada, estás en BIOS: para ahí y sigue el esquema BIOS de la wiki, no este."
			},
			{
				kind: "h",
				text: "Antes de cualquiera de las dos"
			},
			{
				kind: "ul",
				items: [
					"Baja la ISO solo desde archlinux.org/download y comprueba la firma o el checksum de esa página.",
					"Grábala en un USB. En el firmware, desactiva Secure Boot: la imagen oficial no arranca con él puesto.",
					"Arranca la entrada Arch Linux install medium. Llegas a una consola, no a un escritorio."
				]
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "loadkeys la-latin1",
						desc: "Teclado latinoamericano. us si el teclado es estadounidense. list-keymaps lista el resto."
					},
					{
						cmd: "cat /sys/firmware/efi/fw_platform_size",
						desc: "64 significa UEFI de 64 bits. Es el caso de esta guía."
					},
					{
						cmd: "ip link",
						desc: "Nombre de la interfaz. El cable suele tener red sola."
					},
					{
						cmd: "ping -c 3 archlinux.org",
						desc: "Si responde, puedes instalar. Si no, falta red."
					},
					{
						cmd: "timedatectl",
						desc: "El reloj de la ISO ya se sincroniza. Debe verse NTP activo."
					}
				]
			},
			{
				kind: "p",
				text: "Con Wi-Fi, iwctl abre su propio prompt. station lista el dispositivo (a menudo wlan0), scan busca, get-networks muestra nombres y connect pide la clave. exit vuelve a la shell. Vuelve a probar el ping."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "iwctl",
						desc: "Entra al cliente de iwd."
					},
					{
						cmd: "station wlan0 scan",
						desc: "Dentro de iwctl. El nombre sale de device list."
					},
					{
						cmd: "station wlan0 get-networks",
						desc: "Redes visibles."
					},
					{
						cmd: "station wlan0 connect NOMBRE",
						desc: "Pide la contraseña y asocia."
					}
				]
			},
			{
				kind: "h",
				text: "Vía manual"
			},
			{
				kind: "p",
				text: "lsblk enseña discos y particiones. Un SATA aparece como /dev/sda; un NVMe, como /dev/nvme0n1, y sus particiones llevan p1, p2. En los ejemplos, sdX es el disco vacío que elegiste. No reutilices una partición EFI que ya arranque otro sistema: formatearla le quita el arranque."
			},
			{
				kind: "cmds",
				items: [{
					cmd: "lsblk -f",
					desc: "Discos, particiones y si ya tienen sistema de archivos."
				}, {
					cmd: "cfdisk /dev/sdX",
					desc: "Tabla gpt. Crea las particiones y escribe con Write."
				}]
			},
			{
				kind: "kv",
				rows: [
					{
						k: "sdX1",
						v: "EFI System, 1 GiB. Será /boot."
					},
					{
						k: "sdX2",
						v: "Linux swap. Opcional. 4 GiB alcanzan; también puedes dejarla fuera y usar zram después."
					},
					{
						k: "sdX3",
						v: "Linux root (x86-64). El resto del disco. Será /."
					}
				]
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "mkfs.fat -F 32 /dev/sdX1",
						desc: "Formatea la EFI nueva. No lo hagas sobre una EFI que ya uses."
					},
					{
						cmd: "mkswap /dev/sdX2",
						desc: "Solo si creaste swap."
					},
					{
						cmd: "mkfs.ext4 /dev/sdX3",
						desc: "La raíz. ext4 es la base simple. btrfs es otra decisión, no este mínimo."
					},
					{
						cmd: "mount /dev/sdX3 /mnt",
						desc: "Monta la raíz del sistema nuevo."
					},
					{
						cmd: "mount --mkdir /dev/sdX1 /mnt/boot",
						desc: "La EFI queda en /boot, que es lo más simple para systemd-boot."
					},
					{
						cmd: "swapon /dev/sdX2",
						desc: "Activa la swap, si existe, antes de generar el fstab."
					}
				]
			},
			{
				kind: "p",
				text: "Los espejos están en /etc/pacman.d/mirrorlist. Sube al principio uno cercano, o deja que reflector elija. Si reflector no está, edita el archivo a mano: el orden de esa lista es el orden de descarga."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "reflector --country Mexico --latest 10 --sort rate --save /etc/pacman.d/mirrorlist",
						desc: "Opcional. Cambia el país si hace falta. Esto solo afecta a la instalación."
					},
					{
						cmd: "pacstrap -K /mnt base linux linux-firmware networkmanager sudo nano",
						desc: "Sistema mínimo. -K crea un llavero de pacman nuevo en /mnt. Añade intel-ucode o amd-ucode según el procesador."
					},
					{
						cmd: "genfstab -U /mnt >> /mnt/etc/fstab",
						desc: "Escribe el arranque de discos por UUID. Ábrelo y míralo antes de seguir."
					},
					{
						cmd: "arch-chroot -S /mnt",
						desc: "Entras al sistema nuevo. El prompt cambia. -S es el modo systemd que usa la guía oficial."
					}
				]
			},
			{
				kind: "p",
				text: "A partir de aquí las rutas son las del sistema instalado, no las de la ISO. La zona del ejemplo es America/Mexico_City. Lista el resto con ls /usr/share/zoneinfo."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "ln -sf /usr/share/zoneinfo/America/Mexico_City /etc/localtime",
						desc: "Zona horaria."
					},
					{
						cmd: "hwclock --systohc",
						desc: "Guarda esa hora en el reloj del firmware."
					},
					{
						cmd: "passwd",
						desc: "Contraseña de root. No la dejes vacía."
					},
					{
						cmd: "systemctl enable NetworkManager",
						desc: "Sin esto, al reiniciar no hay red. El paquete ya entró con pacstrap."
					},
					{
						cmd: "useradd -m -G wheel -s /bin/bash tuusuario",
						desc: "Usuario de todos los días, en el grupo que podrá usar sudo."
					},
					{
						cmd: "passwd tuusuario",
						desc: "Su contraseña."
					},
					{
						cmd: "EDITOR=nano visudo",
						desc: "Quita el # de la línea %wheel ALL=(ALL:ALL) ALL."
					}
				]
			},
			{
				kind: "pre",
				text: "# /etc/locale.gen  — deja sin # estas dos y corre locale-gen\nen_US.UTF-8 UTF-8\nes_MX.UTF-8 UTF-8\n\n# /etc/locale.conf\nLANG=es_MX.UTF-8\n\n# /etc/vconsole.conf\nKEYMAP=la-latin1\n\n# /etc/hostname\narch\n\n# /etc/hosts\n127.0.0.1  localhost\n::1        localhost\n127.0.1.1  arch.localdomain arch"
			},
			{
				kind: "p",
				text: "locale-gen después de editar locale.gen. Si el teclado de la consola es us, KEYMAP=us. hostnamectl no funciona aquí: no hay dbus. El archivo basta."
			},
			{
				kind: "h",
				text: "Arranque con systemd-boot"
			},
			{
				kind: "p",
				text: "Con la EFI montada en /boot, systemd-boot no necesita un paquete aparte. El UUID de la raíz sale de blkid. Va en la línea options, no se inventa."
			},
			{
				kind: "cmds",
				items: [{
					cmd: "bootctl install",
					desc: "Instala systemd-boot en la EFI."
				}, {
					cmd: "blkid -s UUID -o value /dev/sdX3",
					desc: "El UUID de la raíz. Cópialo en la entrada de abajo."
				}]
			},
			{
				kind: "pre",
				text: "# /boot/loader/loader.conf\ndefault arch.conf\ntimeout 3\nconsole-mode max\neditor no\n\n# /boot/loader/entries/arch.conf\ntitle   Arch Linux\nlinux   /vmlinuz-linux\ninitrd  /initramfs-linux.img\noptions root=UUID=PON-AQUI-EL-UUID rw"
			},
			{
				kind: "note",
				tone: "tip",
				text: "Si instalaste intel-ucode, añade initrd /intel-ucode.img encima de la línea del initramfs. Con amd-ucode el archivo es /amd-ucode.img. Las dos líneas initrd se quedan: primero el microcódigo, luego el initramfs."
			},
			{
				kind: "p",
				text: "GRUB es la otra puerta, útil en BIOS o si vas a convivir con otro sistema. Sigue siendo dentro del chroot, con la EFI en /boot."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "pacman -S grub efibootmgr",
						desc: "Solo si eliges GRUB en vez de systemd-boot. No instales los dos."
					},
					{
						cmd: "grub-install --target=x86_64-efi --efi-directory=/boot --bootloader-id=GRUB",
						desc: "Escribe el cargador en la EFI."
					},
					{
						cmd: "grub-mkconfig -o /boot/grub/grub.cfg",
						desc: "Genera el menú. Si el microcódigo está instalado, lo incorpora."
					}
				]
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "exit",
						desc: "Sales del chroot y vuelves a la ISO."
					},
					{
						cmd: "umount -R /mnt",
						desc: "Desmonta el sistema nuevo."
					},
					{
						cmd: "reboot",
						desc: "Quita el USB cuando se apague la pantalla. Entras con tu usuario, no hace falta la ISO."
					}
				]
			},
			{
				kind: "h",
				text: "Vía archinstall"
			},
			{
				kind: "p",
				text: "archinstall viene en la ISO. Es un menú de texto, no un instalador gráfico: hace el particionado, el pacstrap, el usuario, la red y, si se lo pides, un escritorio. El sistema que queda es Arch. Los perfiles (GNOME, Plasma y compañía) son recetas de archinstall, no paquetes mantenidos como tal: mira qué van a instalar antes de aceptar."
			},
			{
				kind: "cmds",
				items: [{
					cmd: "archinstall",
					desc: "Arranca el menú guiado. Es lo mismo que archinstall guided."
				}]
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Espejos",
						v: "Elige tu país. Es la lista con la que va a bajar el sistema."
					},
					{
						k: "Disco",
						v: "Best-effort default layout reparte solo y borra ese disco. El particionado manual no te impide crear particiones mal alineadas o solapadas."
					},
					{
						k: "Archivos",
						v: "ext4 si quieres lo simple. btrfs si luego vas a usar instantáneas."
					},
					{
						k: "Cifrado",
						v: "Opcional. Si lo activas, sin la frase no entra el sistema."
					},
					{
						k: "Bootloader",
						v: "systemd-boot en UEFI. GRUB si es BIOS o vas a arrancar otro sistema."
					},
					{
						k: "Perfil",
						v: "Minimal deja la consola. Desktop abre otro menú: GNOME, Plasma, Xfce, Sway, Hyprland."
					},
					{
						k: "Audio",
						v: "PipeWire."
					},
					{
						k: "Red",
						v: "NetworkManager. En cableado también puede quedar systemd-networkd."
					},
					{
						k: "Usuario",
						v: "Crea uno y márcalo como superusuario. No dejes la contraseña de root vacía: puedes quedarte sin forma de entrar."
					},
					{
						k: "Zona e idioma",
						v: "America/Mexico_City, teclado la-latin1 o us, locale es_MX.UTF-8."
					},
					{
						k: "Kernel",
						v: "linux, el normal. linux-lts es el otro si prefieres ir un paso atrás."
					}
				]
			},
			{
				kind: "p",
				text: "Cuando el resumen cuadre, Install. Al terminar, reboot y quita el USB. La configuración se puede guardar desde el propio menú y repetir con archinstall --config ese archivo. Un ensayo sin escribir en el disco es archinstall --dry-run."
			},
			{
				kind: "note",
				tone: "warn",
				text: "Si pides ayuda, di que usaste archinstall. El registro queda en /var/log/archinstall/install.log. Un perfil no es soporte de los mantenedores de esos paquetes: si el escritorio falla, el paquete se depura igual, pero la selección fue de la receta."
			},
			{
				kind: "h",
				text: "El primer arranque"
			},
			{
				kind: "p",
				text: "Entras con el usuario que creaste. La red, si NetworkManager quedó habilitado, se maneja con nmcli o con el icono del escritorio. A partir de aquí el mantenimiento es el de la página Arch Linux: el sistema se mueve entero."
			},
			{
				kind: "cmds",
				items: [{
					cmd: "sudo pacman -Syu",
					desc: "Primera actualización. En Arch no se instala sin haber sincronizado."
				}, {
					cmd: "nmcli device wifi connect NOMBRE password CLAVE",
					desc: "Si el escritorio todavía no está y el Wi-Fi no se copió de la ISO."
				}]
			},
			{
				kind: "ext",
				label: "Guía oficial de instalación",
				href: "https://wiki.archlinux.org/title/Installation_guide"
			},
			{
				kind: "ext",
				label: "Archinstall en la wiki",
				href: "https://wiki.archlinux.org/title/Archinstall"
			}
		]
	},
	{
		id: "redhat",
		title: "Red Hat Enterprise Linux",
		name: "RHEL",
		section: "7",
		group: "distros",
		blurb: "La distribución de suscripción para servidores y escritorios que tienen que seguir iguales durante años.",
		related: [
			"fedora",
			"paquetes",
			"procesos"
		],
		blocks: [
			{
				kind: "p",
				text: "RHEL es la pieza que las empresas instalan cuando el contrato importa tanto como el software. Cada versión mayor se mantiene cerca de una década, con correcciones y cambios pequeños, no con el GNOME de la semana. Fedora va por delante y prueba ideas. CentOS Stream es la rama de desarrollo, un poco por delante de RHEL, no una copia gratuita. Las copias compatibles, construidas por otros, son Rocky Linux y AlmaLinux."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Paquetes",
						v: "dnf y rpm, como Fedora, sobre repositorios de Red Hat."
					},
					{
						k: "Escritorio",
						v: "La variante Workstation instala GNOME. El servidor, a menudo, ninguno."
					},
					{
						k: "Init",
						v: "systemd. Red Hat lo empujó hasta volverlo el init de casi todos."
					},
					{
						k: "Seguridad",
						v: "SELinux enforcing. Es parte del producto, no un extra."
					},
					{
						k: "Acceso",
						v: "Hace falta suscripción. Hay un programa de desarrollador para laboratorio."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "cat /etc/redhat-release",
						desc: "Versión mayor y menor."
					},
					{
						cmd: "subscription-manager status",
						desc: "Si la máquina está suscrita y a qué."
					},
					{
						cmd: "sudo dnf update",
						desc: "Aplica erratas. En RHEL, update y upgrade se parecen; la política manda."
					},
					{
						cmd: "sudo systemctl status",
						desc: "El árbol de unidades. En servidores es la página de inicio."
					},
					{
						cmd: "sudo dnf install cockpit",
						desc: "Consola web para administrar sin estar delante."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de RHEL"
			},
			{
				kind: "p",
				text: "Comparte dnf con Fedora y añade la suscripción, Cockpit y podman como camino documentado. apt y pacman no existen en esta consola."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "subscription-manager identity",
						desc: "A qué cuenta y qué sistema está registrada la máquina."
					},
					{
						cmd: "sudo subscription-manager repos --list",
						desc: "Repositorios que la suscripción habilita."
					},
					{
						cmd: "sudo yum update",
						desc: "El nombre viejo. En RHEL reciente llama a dnf."
					},
					{
						cmd: "rpm -qa",
						desc: "Todo lo que el formato rpm tiene instalado."
					},
					{
						cmd: "podman ps",
						desc: "Contenedores. Red Hat documenta podman, no Docker."
					},
					{
						cmd: "podman run --rm ubi9 cat /etc/redhat-release",
						desc: "Un contenedor de la imagen Universal Base Image, si la máquina puede bajarla."
					},
					{
						cmd: "sudo systemctl enable --now cockpit.socket",
						desc: "Deja la consola web escuchando."
					},
					{
						cmd: "getenforce",
						desc: "SELinux forma parte del producto. Debe decir Enforcing."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "La estación de trabajo es un GNOME conservador: la versión que había cuando salió esa mayor, más parches, no la última. Está pensada para entrar, usar el navegador, una suite y herramientas internas, y que un departamento de sistemas pueda describirla dentro de un año. No es el lugar donde mirar el escritorio más nuevo. Para eso está Fedora."
			},
			{
				kind: "p",
				text: "En servidores ni siquiera se instala. La administración gráfica, cuando existe, es Cockpit en el navegador: servicios, discos, terminal y actualizaciones, con la sesión SSH por debajo."
			},
			{
				kind: "note",
				tone: "tip",
				text: "Podman, y no Docker, es el motor de contenedores que Red Hat documenta en RHEL. La sintaxis de podman run se parece a la de docker a propósito."
			},
			{
				kind: "ext",
				label: "Documentación de Red Hat",
				href: "https://docs.redhat.com"
			}
		]
	},
	{
		id: "opensuse",
		title: "openSUSE",
		name: "OPENSUSE",
		section: "7",
		group: "distros",
		blurb: "Dos ritmos, un gestor: Leap va con calma y Tumbleweed rueda. YaST administra el sistema en gráfico y en texto.",
		related: [
			"fedora",
			"paquetes",
			"graficos"
		],
		blocks: [
			{
				kind: "p",
				text: "openSUSE no es una sola cadencia. Leap se alinea con SUSE Linux Enterprise: versiones quietas, para quien quiere un escritorio predecible. Tumbleweed es rolling release, con pruebas automatizadas antes de publicar la instantánea. Las dos comparten zypper, YaST y el mismo aspecto de familia."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Paquetes",
						v: "zypper y rpm."
					},
					{
						k: "Escritorio",
						v: "KDE Plasma y GNOME son de primera. Plasma está especialmente cuidado."
					},
					{
						k: "Admin",
						v: "YaST: módulos gráficos y el mismo YaST en la terminal."
					},
					{
						k: "Discos",
						v: "El instalador propone Btrfs y snapper: una instantánea antes de actualizar."
					},
					{
						k: "Init",
						v: "systemd."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "sudo zypper refresh",
						desc: "Refresca repositorios."
					},
					{
						cmd: "sudo zypper update",
						desc: "Actualiza paquetes en Leap."
					},
					{
						cmd: "sudo zypper dup",
						desc: "El salto de instantánea en Tumbleweed. No es el comando de Leap."
					},
					{
						cmd: "sudo zypper install htop",
						desc: "Instala."
					},
					{
						cmd: "zypper search htop",
						desc: "Busca."
					},
					{
						cmd: "sudo yast",
						desc: "Abre YaST en texto, dentro de la terminal."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de openSUSE"
			},
			{
				kind: "p",
				text: "zypper, YaST y snapper no se usan en las otras distros de este manual. dup y update no son intercambiables."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "zypper lr",
						desc: "Lista los repositorios configurados."
					},
					{
						cmd: "sudo zypper ar URL alias",
						desc: "Añade un repositorio."
					},
					{
						cmd: "sudo zypper dup",
						desc: "Salto de instantánea. Es el gesto de Tumbleweed, no el de Leap."
					},
					{
						cmd: "sudo zypper patch",
						desc: "Aplica parches marcados, más estrecho que update."
					},
					{
						cmd: "sudo yast2 users",
						desc: "Un módulo gráfico concreto. yast a secas abre el texto."
					},
					{
						cmd: "snapper list",
						desc: "Instantáneas de Btrfs que el instalador deja preparadas."
					},
					{
						cmd: "sudo snapper rollback N",
						desc: "Vuelve a una instantánea. Hay que saber el número."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "Si elegiste Plasma, el escritorio se parece a lo que mucha gente espera de un ordenador: panel abajo, menú de aplicaciones, bandeja, y un centro de ajustes que no esconde las opciones. YaST aparece como un panel de control aparte, con módulos de red, usuarios, software y cortafuegos. La versión gráfica y la de texto tocan los mismos ajustes."
			},
			{
				kind: "p",
				text: "GNOME también está soportado de verdad, no como un spin olvidado. El login, con SDDM en Plasma o GDM en GNOME, deja elegir la sesión si hay más de una instalada."
			},
			{
				kind: "note",
				tone: "tip",
				text: "Si una actualización de Tumbleweed sale mal, snapper puede devolverte a la instantánea anterior desde el arranque, antes de entrar al escritorio. Conviene saber que existe antes de necesitarla."
			},
			{
				kind: "ext",
				label: "Documentación de openSUSE",
				href: "https://en.opensuse.org/Portal:Documentation"
			}
		]
	},
	{
		id: "mint",
		title: "Linux Mint",
		name: "MINT",
		section: "7",
		group: "distros",
		blurb: "Escritorio Cinnamon sobre una Ubuntu LTS. Hecho para que el primer día se parezca a un ordenador, no a un experimento.",
		related: [
			"ubuntu",
			"debian",
			"graficos"
		],
		blocks: [
			{
				kind: "p",
				text: "Linux Mint toma una Ubuntu LTS y le cambia el escritorio, la tienda, el gestor de actualizaciones y varias decisiones que en Ubuntu empujan Snap. La edición principal es Cinnamon, escrito por el propio equipo de Mint. También hay MATE y Xfce. LMDE, Linux Mint Debian Edition, apoya la misma idea sobre Debian en lugar de Ubuntu, por si esa base dejara de servir."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Base",
						v: "Ubuntu LTS en la edición principal. Debian en LMDE."
					},
					{
						k: "Paquetes",
						v: "apt. Snap viene desactivado a propósito."
					},
					{
						k: "Escritorio",
						v: "Cinnamon: panel, menú y bandeja. No es GNOME Shell."
					},
					{
						k: "Respaldo",
						v: "Timeshift, para instantáneas del sistema, está en el flujo recomendado."
					},
					{
						k: "Init",
						v: "systemd."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "p",
				text: "Es la terminal de Ubuntu. Sirven apt update, apt install y /etc/os-release. Lo propio de Mint está en herramientas gráficas que también tienen nombre de paquete."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "cat /etc/os-release",
						desc: "Verás ID=linuxmint y la Ubuntu en la que se apoya."
					},
					{
						cmd: "sudo apt update && sudo apt upgrade",
						desc: "Lo mismo que en Ubuntu."
					},
					{
						cmd: "inxi -F",
						desc: "Informe de hardware, si inxi está instalado. Mint suele traerlo."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de Mint"
			},
			{
				kind: "p",
				text: "La base es apt, como Ubuntu, pero snap no responde: Mint lo quita. Lo propio son inxi, Timeshift y las herramientas mint*."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "inxi -Fxz",
						desc: "Informe de hardware, sin mostrar datos de red sensibles."
					},
					{
						cmd: "timeshift --list",
						desc: "Instantáneas del sistema. No incluye tus documentos si así lo configuraste."
					},
					{
						cmd: "sudo timeshift --create",
						desc: "Crea una instantánea antes de un cambio grande."
					},
					{
						cmd: "mintupdate",
						desc: "Abre el gestor de actualizaciones, el mismo de la bandeja."
					},
					{
						cmd: "mintreport",
						desc: "Informes del sistema y de los fallos que Mint recoge."
					},
					{
						cmd: "cinnamon --version",
						desc: "La versión del escritorio, no la de Ubuntu."
					},
					{
						cmd: "snap list",
						desc: "En Mint esta orden no está. La práctica te lo dice en vez de buscar un paquete."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "Cinnamon abre un menú con categorías, deja iconos en el escritorio y mantiene una bandeja visible. Los atajos y el panel se editan en Ajustes del sistema, sin instalar un programa aparte. El gestor de actualizaciones separa actualizaciones seguras de las que cambian el núcleo o los controladores, y te pide que mires antes de aplicar esas."
			},
			{
				kind: "p",
				text: "El escritorio no persigue la última idea de GNOME. Persigue que alguien que viene de Windows encuentre el menú, el panel y la papelera donde los busca. La terminal sigue ahí, igual de capaz."
			},
			{
				kind: "note",
				tone: "tip",
				text: "Timeshift no es una copia de tus documentos si lo dejas en el modo de sistema. Copia el sistema. Los archivos de /home se respaldan aparte, con la herramienta de copias de Mint o con la tuya."
			},
			{
				kind: "ext",
				label: "Documentación de Linux Mint",
				href: "https://linuxmint.com/documentation.php"
			}
		]
	},
	{
		id: "alpine",
		title: "Alpine Linux",
		name: "ALPINE",
		section: "7",
		group: "distros",
		blurb: "Pequeña, con musl y OpenRC. Es la base de muchísimas imágenes de contenedor. El escritorio existe, y no es el motivo.",
		related: [
			"paquetes",
			"procesos",
			"elegir"
		],
		blocks: [
			{
				kind: "p",
				text: "Alpine cabe en muy poco sitio porque no usa la biblioteca C de GNU ni el conjunto GNU de utilidades ni systemd. Usa musl, BusyBox en los perfiles mínimos, y OpenRC para arrancar servicios. Un binario compilado en Ubuntu no se copia y se ejecuta aquí: la libc no es la misma."
			},
			{
				kind: "kv",
				rows: [
					{
						k: "Paquetes",
						v: "apk."
					},
					{
						k: "Init",
						v: "OpenRC. Los comandos son rc-service y rc-update, no systemctl."
					},
					{
						k: "Usuario",
						v: "coreutils de GNU no es lo que hay por defecto. Se puede añadir."
					},
					{
						k: "Escritorio",
						v: "Opcional. setup-desktop instala gnome, plasma, xfce, mate, sway o lxqt."
					},
					{
						k: "Uso típico",
						v: "Contenedores, cortafuegos, aparatos pequeños, sistemas que quieres leer enteros."
					}
				]
			},
			{
				kind: "h",
				text: "En la terminal"
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "cat /etc/alpine-release",
						desc: "La versión."
					},
					{
						cmd: "apk update",
						desc: "Refresca índices."
					},
					{
						cmd: "apk upgrade",
						desc: "Actualiza."
					},
					{
						cmd: "apk add htop",
						desc: "Instala. En Alpine muchas tareas se hacen como root."
					},
					{
						cmd: "apk search htop",
						desc: "Busca."
					},
					{
						cmd: "rc-service sshd status",
						desc: "Estado de un servicio OpenRC."
					},
					{
						cmd: "rc-update add sshd",
						desc: "Lo deja en el arranque, en el runlevel default."
					}
				]
			},
			{
				kind: "h",
				text: "Órdenes propias de Alpine"
			},
			{
				kind: "p",
				text: "apk y OpenRC sustituyen a apt, dnf, pacman y systemctl. En esta consola, systemctl responde que uses rc-service."
			},
			{
				kind: "cmds",
				items: [
					{
						cmd: "apk info htop",
						desc: "Ficha de un paquete, sin instalarlo."
					},
					{
						cmd: "apk policy htop",
						desc: "De qué repositorio saldría."
					},
					{
						cmd: "apk del htop",
						desc: "Lo quita. En Alpine muchas de estas órdenes se hacen como root."
					},
					{
						cmd: "rc-status",
						desc: "Servicios del runlevel actual."
					},
					{
						cmd: "rc-service sshd restart",
						desc: "Reinicia un servicio. No es systemctl restart."
					},
					{
						cmd: "rc-update del sshd",
						desc: "Lo saca del arranque."
					},
					{
						cmd: "setup-desktop",
						desc: "Pregunta gnome, plasma, xfce, mate, sway o lxqt e instala el elegido."
					},
					{
						cmd: "setup-alpine",
						desc: "El instalador. Dentro de un sistema ya instalado no vuelve a empezar."
					},
					{
						cmd: "systemctl status",
						desc: "No existe aquí. La práctica señala OpenRC."
					}
				]
			},
			{
				kind: "h",
				text: "En el escritorio"
			},
			{
				kind: "p",
				text: "No arranca en gráfico. Como root, setup-desktop pregunta el entorno, instala Xorg o el compositor, el gestor de login y los servicios de OpenRC, y al reiniciar aparece LightDM si elegiste Xfce. Xfce es la opción sobria: un panel, un gestor de archivos y poco más. Sway está en la lista, pero el propio asistente no lo trata igual que a los escritorios con login gráfico."
			},
			{
				kind: "p",
				text: "Hace falta el repositorio community, un usuario que no sea root, y permisos para el vídeo y el sonido. El wiki lo da por pasos. En un contenedor nada de esto importa: ahí Alpine no tiene pantalla, y ese es el caso común."
			},
			{
				kind: "note",
				tone: "warn",
				text: "Si un script asume bash y coreutils, en Alpine falla. ash no es bash. apk add bash coreutils cuando de verdad los necesitas, no por reflejo en cada imagen."
			},
			{
				kind: "ext",
				label: "Wiki de Alpine Linux",
				href: "https://wiki.alpinelinux.org"
			}
		]
	}
];
var PAGES = [...corePages, ...distroPages];
var PAGE_MAP = Object.fromEntries(PAGES.map((page) => [page.id, page]));
var ALIASES = {
	ayuda: "inicio",
	help: "inicio",
	meow: "inicio",
	fs: "archivos",
	fhs: "archivos",
	hier: "archivos",
	chmod: "permisos",
	sudo: "permisos",
	usuarios: "permisos",
	grep: "texto",
	tuberias: "texto",
	pipes: "texto",
	ps: "procesos",
	systemd: "procesos",
	ssh: "red",
	apt: "paquetes",
	dnf: "paquetes",
	pacman: "paquetes",
	bash: "shell",
	x11: "graficos",
	wayland: "graficos",
	gnome: "graficos",
	kde: "graficos",
	rhel: "redhat",
	"red-hat": "redhat",
	suse: "opensuse",
	leap: "opensuse",
	tumbleweed: "opensuse",
	cinnamon: "mint",
	lmde: "mint",
	apk: "alpine",
	archinstall: "arch-instalacion",
	"arch-install": "arch-instalacion",
	"instalar arch": "arch-instalacion"
};
var GROUPS = [
	{
		id: "manual",
		label: "Fundamentos",
		dir: "fundamentos"
	},
	{
		id: "sistema",
		label: "El sistema",
		dir: "sistema"
	},
	{
		id: "distros",
		label: "Distribuciones",
		dir: "distros"
	}
];
function getPage(id) {
	return PAGE_MAP[id];
}
function norm(value) {
	return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim();
}
function resolvePageId(token) {
	const key = norm(token);
	if (!key) return void 0;
	if (PAGE_MAP[key]) return key;
	if (ALIASES[key]) return ALIASES[key];
	return PAGES.find((page) => norm(page.title) === key || norm(page.name) === key)?.id;
}
function dirForGroup(group) {
	if (group === "manual") return "fundamentos";
	if (group === "sistema") return "sistema";
	return "distros";
}
function pagesIn(dir) {
	return PAGES.filter((page) => dirForGroup(page.group) === dir);
}
function blockText(block) {
	switch (block.kind) {
		case "p":
		case "pre": return [block.text];
		case "h": return [block.text];
		case "ul": return block.items;
		case "note": return [block.text];
		case "cmds": return block.items.flatMap((item) => [item.cmd, item.desc]);
		case "kv": return block.rows.flatMap((row) => [row.k, row.v]);
		case "ext": return [block.label, block.href];
	}
}
function snippetFor(page, query) {
	if (!query) return page.blurb;
	for (const block of page.blocks) for (const line of blockText(block)) if (norm(line).includes(query)) return line.length > 140 ? `${line.slice(0, 137)}…` : line;
	return page.blurb;
}
function searchManual(query) {
	const q = norm(query);
	if (!q) return PAGES.map((page) => ({
		id: page.id,
		title: page.title,
		name: page.name,
		section: page.section,
		snippet: page.blurb
	}));
	const hits = [];
	for (const page of PAGES) {
		const title = norm(page.title);
		const id = norm(page.id);
		const blurb = norm(page.blurb);
		const body = norm(page.blocks.flatMap(blockText).join("\n"));
		if (![
			title,
			id,
			blurb,
			body,
			norm(page.name)
		].some((part) => part.includes(q))) continue;
		let score = 0;
		if (title.includes(q)) score += 6;
		if (id === q || norm(page.name) === q) score += 5;
		if (blurb.includes(q)) score += 2;
		if (body.includes(q)) score += 1;
		hits.push({
			score,
			hit: {
				id: page.id,
				title: page.title,
				name: page.name,
				section: page.section,
				snippet: snippetFor(page, q)
			}
		});
	}
	hits.sort((a, b) => b.score - a.score || a.hit.title.localeCompare(b.hit.title, "es"));
	return hits.slice(0, 18).map((item) => item.hit);
}
function CatMark({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className,
		viewBox: "0 0 32 32",
		width: "28",
		height: "28",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M7 14 L11 5 L15 14",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M17 14 L21 5 L25 14",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "5.5",
				y: "14",
				width: "21",
				height: "13",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M9 21 H15",
				stroke: "currentColor",
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M17 21 H20",
				stroke: "var(--color-accent)",
				strokeWidth: "1.8"
			})
		]
	});
}
var DISTROS = [
	"ubuntu",
	"debian",
	"fedora",
	"arch",
	"redhat",
	"opensuse",
	"mint",
	"alpine"
];
function isDistro(id) {
	return DISTROS.includes(id);
}
var PROFILES = {
	ubuntu: {
		id: "ubuntu",
		title: "Ubuntu",
		host: "ubuntu",
		shell: "/bin/bash",
		os: "NAME=\"Ubuntu\"\nID=ubuntu\nID_LIKE=debian\nPRETTY_NAME=\"Ubuntu (práctica)\"\n",
		pkgs: [
			"bash",
			"apt",
			"apt-get",
			"apt-cache",
			"dpkg",
			"snap",
			"ufw",
			"lsb_release",
			"add-apt-repository",
			"do-release-upgrade",
			"ubuntu-drivers",
			"aa-status",
			"pro",
			"systemctl",
			"journalctl"
		],
		files: { "/etc/lsb-release": "DISTRIB_ID=Ubuntu\nDISTRIB_RELEASE=práctica\nDISTRIB_CODENAME=práctica\n" }
	},
	debian: {
		id: "debian",
		title: "Debian",
		host: "debian",
		shell: "/bin/bash",
		os: "NAME=\"Debian GNU/Linux\"\nID=debian\nPRETTY_NAME=\"Debian (práctica)\"\n",
		pkgs: [
			"bash",
			"apt",
			"apt-get",
			"apt-cache",
			"dpkg",
			"tasksel",
			"aptitude",
			"reportbug",
			"lsb_release",
			"systemctl",
			"journalctl"
		],
		files: { "/etc/debian_version": "práctica/stable\n" }
	},
	fedora: {
		id: "fedora",
		title: "Fedora",
		host: "fedora",
		shell: "/bin/bash",
		os: "NAME=\"Fedora Linux\"\nID=fedora\nPRETTY_NAME=\"Fedora Linux (práctica)\"\n",
		pkgs: [
			"bash",
			"dnf",
			"yum",
			"rpm",
			"getenforce",
			"setenforce",
			"flatpak",
			"rpm-ostree",
			"systemctl",
			"journalctl"
		],
		files: { "/etc/fedora-release": "Fedora Linux práctica\n" }
	},
	arch: {
		id: "arch",
		title: "Arch Linux",
		host: "arch",
		shell: "/bin/bash",
		os: "NAME=\"Arch Linux\"\nID=arch\nPRETTY_NAME=\"Arch Linux (práctica)\"\n",
		pkgs: [
			"bash",
			"pacman",
			"makepkg",
			"pacman-key",
			"systemctl",
			"journalctl"
		],
		files: {}
	},
	redhat: {
		id: "redhat",
		title: "Red Hat Enterprise Linux",
		host: "rhel",
		shell: "/bin/bash",
		os: "NAME=\"Red Hat Enterprise Linux\"\nID=rhel\nPRETTY_NAME=\"RHEL (práctica)\"\n",
		pkgs: [
			"bash",
			"dnf",
			"yum",
			"rpm",
			"subscription-manager",
			"podman",
			"getenforce",
			"setenforce",
			"systemctl",
			"journalctl"
		],
		files: { "/etc/redhat-release": "Red Hat Enterprise Linux práctica\n" }
	},
	opensuse: {
		id: "opensuse",
		title: "openSUSE",
		host: "opensuse",
		shell: "/bin/bash",
		os: "NAME=\"openSUSE Tumbleweed\"\nID=opensuse-tumbleweed\nPRETTY_NAME=\"openSUSE (práctica)\"\n",
		pkgs: [
			"bash",
			"zypper",
			"yast",
			"snapper",
			"rpm",
			"systemctl",
			"journalctl"
		],
		files: {}
	},
	mint: {
		id: "mint",
		title: "Linux Mint",
		host: "mint",
		shell: "/bin/bash",
		os: "NAME=\"Linux Mint\"\nID=linuxmint\nID_LIKE=ubuntu\nPRETTY_NAME=\"Linux Mint (práctica)\"\n",
		pkgs: [
			"bash",
			"apt",
			"apt-get",
			"apt-cache",
			"dpkg",
			"inxi",
			"timeshift",
			"mintupdate",
			"mintreport",
			"cinnamon",
			"lsb_release",
			"systemctl",
			"journalctl"
		],
		files: {}
	},
	alpine: {
		id: "alpine",
		title: "Alpine Linux",
		host: "alpine",
		shell: "/bin/sh",
		os: "NAME=\"Alpine Linux\"\nID=alpine\nPRETTY_NAME=\"Alpine Linux (práctica)\"\n",
		pkgs: [
			"sh",
			"apk",
			"rc-service",
			"rc-update",
			"rc-status",
			"setup-desktop",
			"setup-alpine"
		],
		files: { "/etc/alpine-release": "práctica\n" }
	}
};
var SHARED = [
	"bash",
	"ls",
	"cat",
	"cp",
	"mv",
	"rm",
	"mkdir",
	"grep",
	"find",
	"ps",
	"ip",
	"ping",
	"curl",
	"ssh"
];
var OWNED = {
	apt: {
		homes: [
			"ubuntu",
			"debian",
			"mint"
		],
		hint: "apt es de Ubuntu, Debian y Mint."
	},
	"apt-get": {
		homes: [
			"ubuntu",
			"debian",
			"mint"
		],
		hint: "apt-get es de la familia Debian."
	},
	"apt-cache": {
		homes: [
			"ubuntu",
			"debian",
			"mint"
		],
		hint: "apt-cache es de la familia Debian."
	},
	"apt-file": {
		homes: ["debian", "ubuntu"],
		hint: "apt-file busca qué paquete trae un archivo. Es de Debian y Ubuntu."
	},
	dpkg: {
		homes: [
			"ubuntu",
			"debian",
			"mint"
		],
		hint: "dpkg es el bajo nivel de la familia Debian."
	},
	snap: {
		homes: ["ubuntu"],
		hint: "snap lo integra Ubuntu. Mint lo desactiva."
	},
	ufw: {
		homes: ["ubuntu"],
		hint: "ufw es el cortafuegos que Ubuntu documenta de serie."
	},
	lsb_release: {
		homes: [
			"ubuntu",
			"debian",
			"mint"
		],
		hint: "lsb_release vive en la familia Debian."
	},
	"add-apt-repository": {
		homes: ["ubuntu", "mint"],
		hint: "add-apt-repository es de Ubuntu y derivados."
	},
	"do-release-upgrade": {
		homes: ["ubuntu"],
		hint: "do-release-upgrade salta de versión en Ubuntu."
	},
	"ubuntu-drivers": {
		homes: ["ubuntu"],
		hint: "ubuntu-drivers solo existe en Ubuntu."
	},
	"aa-status": {
		homes: ["ubuntu"],
		hint: "aa-status mira AppArmor, el perfil de Ubuntu."
	},
	pro: {
		homes: ["ubuntu"],
		hint: "pro consulta Ubuntu Pro."
	},
	tasksel: {
		homes: ["debian"],
		hint: "tasksel instala conjuntos de software en Debian."
	},
	aptitude: {
		homes: ["debian"],
		hint: "aptitude es el frontal alternativo de Debian."
	},
	reportbug: {
		homes: ["debian"],
		hint: "reportbug abre un informe de fallo de Debian."
	},
	dnf: {
		homes: ["fedora", "redhat"],
		hint: "dnf es el gestor de Fedora y de RHEL."
	},
	yum: {
		homes: ["fedora", "redhat"],
		hint: "yum es el nombre viejo de dnf."
	},
	rpm: {
		homes: [
			"fedora",
			"redhat",
			"opensuse"
		],
		hint: "rpm es el formato de Fedora, RHEL y openSUSE."
	},
	getenforce: {
		homes: ["fedora", "redhat"],
		hint: "getenforce lee SELinux, en Fedora y RHEL."
	},
	setenforce: {
		homes: ["fedora", "redhat"],
		hint: "setenforce cambia SELinux hasta el reinicio."
	},
	flatpak: {
		homes: ["fedora"],
		hint: "en esta práctica flatpak está en la consola de Fedora."
	},
	"rpm-ostree": {
		homes: ["fedora"],
		hint: "rpm-ostree es de Silverblue y Kinoite."
	},
	pacman: {
		homes: ["arch"],
		hint: "pacman es el gestor de Arch."
	},
	makepkg: {
		homes: ["arch"],
		hint: "makepkg construye un paquete desde un PKGBUILD."
	},
	"pacman-key": {
		homes: ["arch"],
		hint: "pacman-key administra las firmas de Arch."
	},
	"subscription-manager": {
		homes: ["redhat"],
		hint: "subscription-manager es de RHEL."
	},
	podman: {
		homes: ["redhat", "fedora"],
		hint: "podman es el motor de contenedores de esta familia."
	},
	zypper: {
		homes: ["opensuse"],
		hint: "zypper es el gestor de openSUSE."
	},
	yast: {
		homes: ["opensuse"],
		hint: "yast administra openSUSE, también en texto."
	},
	snapper: {
		homes: ["opensuse"],
		hint: "snapper lista instantáneas. openSUSE lo trae de serie."
	},
	apk: {
		homes: ["alpine"],
		hint: "apk es el gestor de Alpine."
	},
	"rc-service": {
		homes: ["alpine"],
		hint: "rc-service es OpenRC, el init de Alpine."
	},
	"rc-update": {
		homes: ["alpine"],
		hint: "rc-update deja un servicio al arranque en OpenRC."
	},
	"rc-status": {
		homes: ["alpine"],
		hint: "rc-status es de OpenRC."
	},
	"setup-desktop": {
		homes: ["alpine"],
		hint: "setup-desktop instala un escritorio en Alpine."
	},
	"setup-alpine": {
		homes: ["alpine"],
		hint: "setup-alpine es el instalador de Alpine."
	},
	inxi: {
		homes: ["mint"],
		hint: "inxi viene de serie en Linux Mint."
	},
	timeshift: {
		homes: ["mint"],
		hint: "timeshift es el flujo de instantáneas de Mint."
	},
	mintupdate: {
		homes: ["mint"],
		hint: "mintupdate es el actualizador de Mint en terminal."
	},
	mintreport: {
		homes: ["mint"],
		hint: "mintreport es la herramienta de informes de Mint."
	},
	cinnamon: {
		homes: ["mint"],
		hint: "cinnamon es el escritorio de Linux Mint."
	},
	systemctl: {
		homes: [
			"ubuntu",
			"debian",
			"fedora",
			"arch",
			"redhat",
			"opensuse",
			"mint"
		],
		hint: "systemctl es systemd. Alpine usa OpenRC: rc-service."
	},
	journalctl: {
		homes: [
			"ubuntu",
			"debian",
			"fedora",
			"arch",
			"redhat",
			"opensuse",
			"mint"
		],
		hint: "journalctl lee el registro de systemd. Alpine no lo trae."
	}
};
var text = (value) => ({
	tone: "text",
	text: value
});
var dim = (value) => ({
	tone: "dim",
	text: value
});
var warn = (value) => ({
	tone: "warn",
	text: value
});
var heading = (value) => ({
	tone: "title",
	text: value
});
function freshVfs(id) {
	const profile = PROFILES[id];
	const home = "/home/meow";
	const entries = {
		"/": { kind: "dir" },
		"/home": { kind: "dir" },
		"/home/meow": { kind: "dir" },
		"/tmp": { kind: "dir" },
		"/etc": { kind: "dir" },
		"/usr": { kind: "dir" },
		"/usr/bin": { kind: "dir" },
		"/var": { kind: "dir" },
		"/var/log": { kind: "dir" },
		[`${home}/notas.txt`]: {
			kind: "file",
			text: "apuntes de práctica\n"
		},
		"/etc/hostname": {
			kind: "file",
			text: `${profile.host}\n`
		},
		"/etc/os-release": {
			kind: "file",
			text: profile.os
		},
		"/etc/passwd": {
			kind: "file",
			text: "root:x:0:0:root:/root:/bin/sh\nmeow:x:1000:1000:meow:/home/meow:" + profile.shell + "\n"
		},
		"/var/log/syslog": {
			kind: "file",
			text: "meow[1]: sesión de práctica, sin máquina real\n"
		}
	};
	for (const [path, body] of Object.entries(profile.files)) entries[path] = {
		kind: "file",
		text: body
	};
	return {
		cwd: home,
		home,
		entries,
		env: {
			USER: "meow",
			HOME: home,
			SHELL: profile.shell,
			PATH: "/usr/bin:/bin",
			EDITOR: "nano"
		},
		pkgs: [...profile.pkgs],
		history: []
	};
}
function bootLines(id) {
	const profile = PROFILES[id];
	return [
		heading(`CONSOLA DE PRÁCTICA · ${profile.title}`),
		text("Emula el prompt y las órdenes de esta distro. No sale nada de la app."),
		dim("help · manual (volver al lector) · practica <otra>"),
		text("")
	];
}
function practiceWhere(id, vfs) {
	const cwd = vfs.cwd;
	const path = cwd === vfs.home ? "~" : cwd.startsWith(`${vfs.home}/`) ? `~${cwd.slice(vfs.home.length)}` : cwd;
	return {
		host: `meow@${PROFILES[id].host}`,
		path
	};
}
function runPractice(raw, id, vfs) {
	const trimmed = raw.trim();
	const next = {
		...vfs,
		history: [...vfs.history, trimmed]
	};
	if (!trimmed) return {
		lines: [],
		vfs: next
	};
	const chain = splitChain(trimmed);
	let current = next;
	let lines = [];
	for (const piece of chain) {
		const ran = runPiece(piece.cmd, id, current);
		current = ran.vfs;
		lines = [...lines, ...ran.lines];
		if (ran.effect) return {
			lines,
			vfs: current,
			effect: ran.effect
		};
		const failed = ran.lines.some((line) => line.tone === "warn");
		if (piece.next === "&&" && failed) break;
		if (piece.next === "||" && !failed) break;
	}
	return {
		lines,
		vfs: current
	};
}
function runPiece(trimmed, id, vfs) {
	if (trimmed === "clear") return {
		lines: [],
		vfs,
		effect: "clear"
	};
	if (trimmed === "gui" || trimmed === "escritorio") return {
		lines: [],
		vfs,
		effect: "gui"
	};
	if (trimmed === "manual" || trimmed === "exit" || trimmed === "logout") return {
		lines: [],
		vfs,
		effect: "manual"
	};
	if (/^(?:practica|práctica|distro)$/i.test(trimmed)) return {
		lines: [text("uso: practica ubuntu|debian|fedora|arch|redhat|opensuse|mint|alpine")],
		vfs
	};
	const jump = /^(?:practica|práctica|distro)\s+(\S+)$/i.exec(trimmed);
	if (jump) {
		const name = jump[1].toLowerCase();
		if (!isDistro(name)) return {
			lines: [warn(`no hay consola para «${name}».`)],
			vfs
		};
		if (name === id) return {
			lines: [dim("ya estás en esa consola.")],
			vfs
		};
		return {
			lines: [],
			vfs,
			effect: { practice: name }
		};
	}
	const stages = splitPipes(trimmed);
	let stdin = null;
	let current = vfs;
	let lines = [];
	for (const stage of stages) {
		const ran = execStage(stage, id, current, stdin);
		current = ran.vfs;
		lines = ran.lines;
		stdin = ran.stdout;
	}
	return {
		lines,
		vfs: current
	};
}
function execStage(raw, id, vfs, stdin) {
	const redir = splitRedir(raw);
	if (redir.op && !redir.target) return {
		lines: [warn("falta el archivo de redirección.")],
		vfs,
		stdout: ""
	};
	let cmd = redir.cmd;
	let sudo = false;
	if (/^sudo(\s|$)/.test(cmd)) {
		sudo = true;
		cmd = cmd.replace(/^sudo\s*/, "");
		if (!cmd || cmd === "-i" || cmd === "-s") return {
			lines: [warn("aquí no hay sesión de root. antepone sudo a una orden concreta.")],
			vfs,
			stdout: ""
		};
	}
	const args = splitArgs(cmd).map((token) => expand(token, vfs));
	const name = args[0] ?? "";
	if (!name) return {
		lines: [],
		vfs,
		stdout: ""
	};
	const ran = dispatch(name, args.slice(1), id, vfs, stdin, sudo);
	if (!redir.op || !redir.target) return ran;
	const body = ran.stdout.endsWith("\n") || !ran.stdout ? ran.stdout : `${ran.stdout}\n`;
	const path = resolvePath(vfs, redir.target);
	const prev = vfs.entries[path];
	const written = redir.op === ">>" && prev?.kind === "file" ? prev.text + body : body;
	return {
		lines: [...ran.lines.filter((line) => line.tone === "warn"), dim(`simulación: escrito en ${path}`)],
		vfs: {
			...ran.vfs,
			entries: {
				...ran.vfs.entries,
				[path]: {
					kind: "file",
					text: written
				}
			}
		},
		stdout: ""
	};
}
function dispatch(name, args, id, vfs, stdin, sudo) {
	if (name === "yast2") name = "yast";
	if (name === "snap" && id === "mint") return {
		lines: [warn("snap no está en Mint: la distro lo desactiva. sigue con apt.")],
		vfs,
		stdout: ""
	};
	if (name === "yay" || name === "paru") {
		const where = id === "arch" ? "Arch no lo trae instalado." : `no forma parte de ${PROFILES[id].title}.`;
		return {
			lines: [warn(`${name} es un helper del AUR. ${where}`)],
			vfs,
			stdout: ""
		};
	}
	const owned = OWNED[name];
	if (owned && !owned.homes.includes(id)) return {
		lines: [warn(`bash: ${name}: orden no encontrada. ${owned.hint}`)],
		vfs,
		stdout: ""
	};
	const shared = runShared(name, args, id, vfs, stdin);
	if (shared) return shared;
	const local = runLocal(name, args, id, vfs, sudo);
	if (local) return local;
	if (owned) return {
		lines: [warn(`${name}: falta un subcomando. escribe ${name} --help`)],
		vfs,
		stdout: ""
	};
	return {
		lines: [warn(`bash: ${name}: orden no encontrada. help lista lo que esta consola simula.`)],
		vfs,
		stdout: ""
	};
}
function runShared(name, args, id, vfs, stdin) {
	if (name === "help" || name === "ayuda") return pack(helpLines(id), vfs);
	if (name === "pwd") return pack([text(vfs.cwd)], vfs);
	if (name === "whoami") return pack([text("meow")], vfs);
	if (name === "id") return pack([text("uid=1000(meow) gid=1000(meow) grupos=1000(meow)")], vfs);
	if (name === "hostname") return pack([text(PROFILES[id].host)], vfs);
	if (name === "uname") return pack([text(args.includes("-a") ? `Linux ${PROFILES[id].host} 6.x práctica x86_64 GNU/Linux` : "Linux")], vfs);
	if (name === "date") return pack([text((/* @__PURE__ */ new Date()).toLocaleString("es-MX", { hour12: false }))], vfs);
	if (name === "uptime") return pack([text(" 10:41 up 0 min, 1 user, load average: 0.00, 0.00, 0.00")], vfs);
	if (name === "free") return pack([text("               total        used        free"), text("Mem:         2048Mi       512Mi      1400Mi")], vfs);
	if (name === "df") return pack([text("S.ficheros  Tamaño  Usados  Disp  Uso% Montado"), text("/dev/vda1    20G     4.1G   15G   22% /")], vfs);
	if (name === "echo") return pack([text(args.join(" "))], vfs);
	if (name === "printf") return pack([text(args.join(" "))], vfs);
	if (name === "history") return pack(vfs.history.map((item, index) => text(`${String(index + 1).padStart(4)}  ${item}`)), vfs);
	if (name === "env" || name === "printenv") return pack(Object.entries(vfs.env).map(([key, value]) => text(`${key}=${value}`)), vfs);
	if (name === "export") {
		const pair = args[0] ?? "";
		const eq = pair.indexOf("=");
		if (eq <= 0) return pack([warn("uso: export NOMBRE=valor")], vfs);
		const key = pair.slice(0, eq);
		const value = pair.slice(eq + 1);
		return {
			lines: [],
			stdout: "",
			vfs: {
				...vfs,
				env: {
					...vfs.env,
					[key]: value
				}
			}
		};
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
	if (name === "ps") return pack([
		text("USER  PID  COMMAND"),
		text("meow    1  bash"),
		text("meow   42  " + (id === "alpine" ? "openrc" : "systemd")),
		text(`meow   77  ${PROFILES[id].pkgs[1] ?? "sh"}`)
	], vfs);
	if (name === "ip") return pack([text("1: lo  inet 127.0.0.1/8"), text("2: eth0  inet 10.0.0.21/24")], vfs);
	if (name === "ping") return pack([text("PING 1.1.1.1: 4 paquetes, tiempo 0 ms"), dim("simulación: no salió ningún paquete.")], vfs);
	if (name === "curl" || name === "wget") return pack([text("HTTP/1.1 200"), dim("simulación: no hubo red.")], vfs);
	if (name === "ssh" || name === "scp") return pack([warn(`${name} no abre una máquina real desde aquí.`)], vfs);
	if (name === "man") return pack([dim(args[0] ? `en el lector: man ${args[0]}. aquí no se pagina el manual del sistema.` : "uso: man orden")], vfs);
	if (name === "clear") return pack([], vfs);
	return null;
}
function runLocal(name, args, id, vfs, sudo) {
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
	if (name === "add-apt-repository") return needSudo(sudo, [dim(`simulación: no se añadió el repositorio ${args[0] ?? ""}.`)], vfs);
	if (name === "do-release-upgrade") return pack([text("No hay versión nueva que calcular en esta práctica.")], vfs);
	if (name === "ubuntu-drivers") return pack([text("No hay controladores adicionales en la máquina simulada.")], vfs);
	if (name === "aa-status") return pack([text("apparmor module is loaded."), text("0 profiles are in enforce mode. (práctica)")], vfs);
	if (name === "pro") return pack([text("Ubuntu Pro: esta consola no tiene suscripción.")], vfs);
	if (name === "tasksel") return pack([text("Se marcaría un escritorio. No se instaló nada."), dim("simulación.")], vfs);
	if (name === "aptitude") return pack([text("aptitude es el frontal de Debian. aquí solo confirma que existe.")], vfs);
	if (name === "reportbug") return pack([text("reportbug abriría un informe. no se envió.")], vfs);
	if (name === "dnf" || name === "yum" && id !== "fedora") return dnf(args, id, vfs, sudo);
	if (name === "yum") return pack([dim("yum avisa y llama a dnf."), ...dnf(args, id, vfs, sudo).lines], vfs);
	if (name === "rpm") {
		if (args[0] === "-qa" || args.includes("-qa")) return pack(vfs.pkgs.slice(0, 8).map((item) => text(`${item}-práctica`)), vfs);
		if (args.includes("-q") || args[0] === "-q") return pack([text(`${args.filter((item) => !item.startsWith("-")).at(-1) ?? "paquete"} no está instalado (práctica)`)], vfs);
		return pack([text("uso: rpm -q paquete | rpm -qa")], vfs);
	}
	if (name === "getenforce") return pack([text("Enforcing")], vfs);
	if (name === "setenforce") return pack([warn("setenforce 0 solo duraría hasta reiniciar. aquí no cambia nada.")], vfs);
	if (name === "flatpak") return pack([text(args[0] === "remotes" ? "" : "flatpak simulado. no se habló con Flathub.")], vfs);
	if (name === "rpm-ostree") return pack([
		text("rpm-ostree status"),
		text("State: idle"),
		dim("Silverblue/Kinoite. esta sesión es la Fedora clásica de práctica.")
	], vfs);
	if (name === "pacman") return pacman(args, vfs, sudo);
	if (name === "makepkg") return pack([warn("makepkg leería un PKGBUILD del directorio actual. no hay compilación.")], vfs);
	if (name === "pacman-key") return pack([dim("simulación: no se tocaron las llaves.")], vfs);
	if (name === "subscription-manager") return pack([text(args[0] === "status" ? "Estado general: Desconocido (sin suscripción en la práctica)" : "uso: subscription-manager status")], vfs);
	if (name === "podman") return pack([text(args[0] === "ps" ? "CONTAINER ID  IMAGE  STATUS" : "podman simulado. no hay motor en marcha.")], vfs);
	if (name === "zypper") return zypper(args, vfs, sudo);
	if (name === "yast") return pack([
		text("YaST (texto)"),
		text("Módulos: software, red, usuarios, cortafuegos"),
		dim("simulación: no se abrió la interfaz.")
	], vfs);
	if (name === "snapper") return pack([
		text(" # | Tipo   | Fecha"),
		text(" 0 | single | ahora"),
		dim("simulación: no hay Btrfs debajo.")
	], vfs);
	if (name === "apk") return apk(args, vfs, sudo);
	if (name === "rc-service") return pack([text(`${args[0] ?? "servicio"} ${args[1] ?? "status"}: simulado`)], vfs);
	if (name === "rc-update") return pack([dim(`simulación: rc-update ${args.join(" ") || "show"} no tocó el runlevel.`)], vfs);
	if (name === "rc-status") return pack([text("Runlevel: default"), text(" networking [ started ]")], vfs);
	if (name === "setup-desktop") return pack([text("Which desktop environment? ('gnome', 'plasma', 'xfce', 'mate', 'sway', 'lxqt' or 'none')"), dim("simulación: no se instaló un escritorio.")], vfs);
	if (name === "setup-alpine") return pack([text("setup-alpine es el instalador. esta sesión ya está dentro.")], vfs);
	if (name === "inxi") return pack([
		text("CPU: práctica"),
		text("Kernel: Linux"),
		text(`Distro: ${PROFILES[id].title}`)
	], vfs);
	if (name === "timeshift") return pack([text(args.includes("--list") ? "No hay instantáneas." : "timeshift simulado.")], vfs);
	if (name === "mintupdate" || name === "mintreport") return pack([dim(`${name} abriría la herramienta gráfica de Mint.`)], vfs);
	if (name === "cinnamon") return pack([text(args.includes("--version") ? "Cinnamon práctica" : "cinnamon es el escritorio, no una orden de paquetes.")], vfs);
	if (name === "systemctl") return systemctl(args, sudo, vfs);
	if (name === "journalctl") return pack([text("meow[1]: sesión de práctica"), dim("simulación: no hay journal del núcleo.")], vfs);
	return null;
}
function apt(name, args, vfs, sudo) {
	const sub = args[0] ?? "";
	if (sub === "update" || sub === "search" || sub === "show" || sub === "policy") return pack(sub === "update" ? [text("Leyendo lista de paquetes... Hecho"), dim("simulación: no se contactó ningún servidor.")] : [text(args[1] ? `${args[1]}: candidato de práctica` : `uso: ${name} ${sub} paquete`)], vfs);
	if (![
		"install",
		"remove",
		"upgrade",
		"full-upgrade",
		"autoremove"
	].includes(sub)) return pack([text(`uso: ${name} update|upgrade|full-upgrade|install|remove|search|show|autoremove`)], vfs);
	if (!sudo) return pack([warn("hay que ser root: sudo " + name + " " + args.join(" "))], vfs);
	if (sub === "install" && args[1]) {
		const pkgs = args.slice(1).filter((item) => !item.startsWith("-"));
		const vfsNext = {
			...vfs,
			pkgs: [.../* @__PURE__ */ new Set([...vfs.pkgs, ...pkgs])]
		};
		return pack([text(`Instalados (simulación): ${pkgs.join(", ")}`), dim("no se descargó ningún paquete.")], vfsNext);
	}
	return pack([text(`${name} ${sub}: nada que hacer.`), dim("simulación.")], vfs);
}
function dnf(args, id, vfs, sudo) {
	const sub = args[0] ?? "";
	if (sub === "search" || sub === "info") return pack([text(args[1] ? `Coincidencia: ${args[1]} (práctica)` : "uso: dnf search nombre")], vfs);
	if (sub === "group") {
		if (args[1] === "install") {
			if (!sudo) return pack([warn("hay que ser root: sudo dnf group install …")], vfs);
			return pack([text(`Grupo marcado: ${args.slice(2).join(" ") || "entorno"}`), dim("simulación: no se instaló un escritorio.")], vfs);
		}
		return pack([text("Entornos: Workstation, KDE Plasma, Xfce")], vfs);
	}
	if (![
		"install",
		"remove",
		"upgrade",
		"update",
		"system-upgrade"
	].includes(sub)) return pack([text("uso: dnf upgrade|install|remove|search|info|group")], vfs);
	if (!sudo) return pack([warn("hay que ser root: sudo dnf " + args.join(" "))], vfs);
	if (sub === "install" && args[1]) {
		const pkgs = args.slice(1).filter((item) => !item.startsWith("-"));
		return pack([text(`Instalado (simulación, ${PROFILES[id].title}): ${pkgs.join(", ")}`)], {
			...vfs,
			pkgs: [.../* @__PURE__ */ new Set([...vfs.pkgs, ...pkgs])]
		});
	}
	return pack([text("Dependencias resueltas. Nada que hacer."), dim("simulación.")], vfs);
}
function pacman(args, vfs, sudo) {
	const flag = args[0] ?? "";
	if (flag.startsWith("-Ss") || flag === "-Ss") return pack([text(`extra/${args[1] ?? "paquete"} práctica`)], vfs);
	if (flag === "-Qi" || flag.startsWith("-Qi")) return pack([
		text(`Nombre            : ${args[1] ?? "bash"}`),
		text("Versión           : práctica"),
		text("Descripción       : ficha simulada")
	], vfs);
	if (flag === "-F" || flag.startsWith("-F")) return pack([text(`extra/glibc ${args[1] ?? "archivo"}`), dim("simulación: el índice de archivos no se sincronizó.")], vfs);
	if (flag.startsWith("-Q")) return pack(vfs.pkgs.filter((item) => [
		"firefox",
		"htop",
		"vim",
		"git"
	].includes(item) || item === args[1]).map((item) => text(item)).concat(vfs.pkgs.includes("firefox") ? [] : [dim("nada instalado por ti todavía.")]), vfs);
	if (flag === "-Syu" || flag === "-S" || flag === "-Rns" || flag === "-Sy") {
		if (flag === "-Sy") return pack([warn("pacman -Sy sin -u deja las bases por delante de los paquetes. el gesto normal es pacman -Syu.")], vfs);
		if (!sudo) return pack([warn("hay que ser root: sudo pacman " + args.join(" "))], vfs);
		if (flag === "-S" && args[1]) {
			const pkgs = args.slice(1);
			return pack([text(`instalando ${pkgs.join(" ")} (simulación)`), dim("no hubo descarga.")], {
				...vfs,
				pkgs: [.../* @__PURE__ */ new Set([...vfs.pkgs, ...pkgs])]
			});
		}
		return pack([text("no hay nada que hacer"), dim("simulación: el sistema no se actualizó.")], vfs);
	}
	return pack([text("uso: pacman -Syu | -S paquete | -Ss texto | -Rns paquete | -Qe")], vfs);
}
function zypper(args, vfs, sudo) {
	const sub = args[0] ?? "";
	if (sub === "search" || sub === "se" || sub === "lr") return pack([text(sub === "lr" ? "1 | repo-oss | práctica" : `S | Nombre | ${args[1] ?? ""}`)], vfs);
	if (sub === "ar" || sub === "addrepo") {
		if (!sudo) return pack([warn("hay que ser root: sudo zypper ar URL alias")], vfs);
		return pack([dim(`simulación: no se añadió el repositorio ${args[1] ?? ""}.`)], vfs);
	}
	if (sub === "patch") {
		if (!sudo) return pack([warn("hay que ser root: sudo zypper patch")], vfs);
		return pack([text("No hay parches pendientes."), dim("simulación.")], vfs);
	}
	if (![
		"refresh",
		"ref",
		"update",
		"up",
		"dup",
		"install",
		"in",
		"remove",
		"rm"
	].includes(sub)) return pack([text("uso: zypper refresh|update|dup|install|search|lr")], vfs);
	if (!sudo) return pack([warn("hay que ser root: sudo zypper " + args.join(" "))], vfs);
	if ((sub === "install" || sub === "in") && args[1]) return pack([text(`Instalando ${args[1]} (simulación)`)], {
		...vfs,
		pkgs: [.../* @__PURE__ */ new Set([...vfs.pkgs, args[1]])]
	});
	if (sub === "dup") return pack([text("zypper dup mueve Tumbleweed de instantánea."), dim("simulación: Leap usaría zypper update.")], vfs);
	return pack([text("Hecho. Nada que hacer."), dim("simulación.")], vfs);
}
function apk(args, vfs, sudo) {
	const sub = args[0] ?? "";
	if (sub === "search" || sub === "info" || sub === "policy") return pack([text(args[1] ? `${args[1]} está en community (práctica)` : "uso: apk search nombre")], vfs);
	if (![
		"update",
		"upgrade",
		"add",
		"del"
	].includes(sub)) return pack([text("uso: apk update|upgrade|add|del|search")], vfs);
	if (!sudo && sub !== "search") return pack([warn("en Alpine esto suele ser root: apk " + args.join(" "))], vfs);
	if (sub === "add" && args[1]) return pack([text(`OK: ${args[1]} (simulación)`)], {
		...vfs,
		pkgs: [.../* @__PURE__ */ new Set([...vfs.pkgs, args[1]])]
	});
	return pack([text("OK: práctica"), dim("simulación: no hubo red.")], vfs);
}
function snap(args, vfs, sudo) {
	const sub = args[0] ?? "list";
	if (sub === "list" || sub === "find") return pack([text(sub === "list" ? "Nombre  Versión  Rev  Seguimiento" : `Nombre: ${args[1] ?? ""}`)], vfs);
	if (sub === "install" || sub === "refresh" || sub === "remove") {
		if (!sudo) return pack([warn("sudo snap " + args.join(" "))], vfs);
		return pack([dim("simulación: el canal de Snap no se tocó.")], vfs);
	}
	return pack([text("uso: snap list|find|install|refresh|remove")], vfs);
}
function systemctl(args, sudo, vfs) {
	const sub = args[0] ?? "status";
	if ([
		"start",
		"stop",
		"restart",
		"enable",
		"disable"
	].includes(sub) && !sudo) return pack([warn(`sudo systemctl ${args.join(" ")}`)], vfs);
	if (sub === "status") return pack([
		text(`● ${args[1] ?? "sistema"}`),
		text("Active: active (running)"),
		dim("simulación.")
	], vfs);
	return pack([dim(`simulación: systemctl ${args.join(" ")} no cambió el arranque.`)], vfs);
}
function helpLines(id) {
	const own = Object.entries(OWNED).filter(([, info]) => info.homes.includes(id)).map(([cmd]) => cmd).sort();
	return [
		heading(`órdenes simuladas · ${PROFILES[id].title}`),
		text("comunes: ls cd pwd cat echo mkdir touch cp mv rm grep head tail wc find ps ip ping"),
		text("propias: " + own.join(" ")),
		dim("lo que sea de otra distro responde «orden no encontrada» y dice cuál la usa."),
		dim("manual o exit vuelven al lector. practica <distro> cambia de consola.")
	];
}
function ls(args, vfs, id) {
	const long = args.some((arg) => arg.startsWith("-") && arg.includes("l"));
	const target = args.filter((arg) => !arg.startsWith("-")).at(-1);
	const dir = target ? resolvePath(vfs, target) : vfs.cwd;
	const node = vfs.entries[dir];
	if (!node) return pack([warn(`ls: no se puede acceder a '${target ?? dir}': No existe`)], vfs);
	if (node.kind === "file") return pack([text(target ?? dir)], vfs);
	const names = dir === "/usr/bin" ? [.../* @__PURE__ */ new Set([...SHARED, ...vfs.pkgs])].sort() : children(vfs, dir);
	const selinux = args.some((arg) => arg.startsWith("-") && arg.includes("Z"));
	const context = id === "fedora" || id === "redhat" ? "system_u:object_r:etc_t:s0" : null;
	if (!long && !selinux) return pack([text(names.join("  ") || "")], vfs);
	return pack(names.map((item) => {
		const path = dir === "/" ? `/${item}` : `${dir}/${item}`;
		const mode = (vfs.entries[path]?.kind ?? (dir === "/usr/bin" ? "file" : "file")) === "dir" ? "drwxr-xr-x" : "-rw-r--r--";
		const extra = selinux ? `  ${context ?? "sin SELinux"}` : "";
		return text(long || selinux ? `${mode}${extra}  meow meow  ${item}` : item);
	}), vfs);
}
function cd(args, vfs) {
	const raw = args[0] ?? "~";
	const path = raw === "-" ? vfs.home : resolvePath(vfs, raw);
	const node = vfs.entries[path];
	if (!node || node.kind !== "dir") return pack([warn(`bash: cd: ${raw}: No existe el directorio`)], vfs);
	return {
		lines: [],
		stdout: "",
		vfs: {
			...vfs,
			cwd: path
		}
	};
}
function cat(args, vfs, stdin) {
	if (args.length === 0) return pack(stdin ? stdin.split("\n").map((line) => text(line)) : [warn("uso: cat archivo")], vfs);
	const lines = [];
	for (const arg of args) {
		const path = resolvePath(vfs, arg);
		const node = vfs.entries[path];
		if (!node) lines.push(warn(`cat: ${arg}: No existe el fichero`));
		else if (node.kind === "dir") lines.push(warn(`cat: ${arg}: Es un directorio`));
		else node.text.split("\n").forEach((line) => lines.push(text(line)));
	}
	return pack(lines, vfs);
}
function mkdir(args, vfs) {
	const parents = args.includes("-p");
	const name = args.filter((arg) => !arg.startsWith("-")).at(-1);
	if (!name) return pack([warn("uso: mkdir directorio")], vfs);
	const path = resolvePath(vfs, name);
	const entries = {
		...vfs.entries,
		[path]: { kind: "dir" }
	};
	if (parents) {
		const bits = path.split("/").filter(Boolean);
		let acc = "";
		for (const bit of bits) {
			acc += `/${bit}`;
			entries[acc] = entries[acc] ?? { kind: "dir" };
		}
	}
	return {
		lines: [],
		stdout: "",
		vfs: {
			...vfs,
			entries
		}
	};
}
function touch(args, vfs) {
	const name = args[0];
	if (!name) return pack([warn("uso: touch archivo")], vfs);
	const path = resolvePath(vfs, name);
	if (vfs.entries[path]) return {
		lines: [],
		stdout: "",
		vfs
	};
	return {
		lines: [],
		stdout: "",
		vfs: {
			...vfs,
			entries: {
				...vfs.entries,
				[path]: {
					kind: "file",
					text: ""
				}
			}
		}
	};
}
function rm(args, vfs) {
	const recursive = args.some((arg) => arg === "-r" || arg === "-rf" || arg === "-fr");
	const name = args.filter((arg) => !arg.startsWith("-")).at(-1);
	if (!name) return pack([warn("uso: rm archivo")], vfs);
	const path = resolvePath(vfs, name);
	if (path === "/" || path === vfs.home) return pack([warn("no borro la raíz ni tu casa, ni en una simulación.")], vfs);
	const node = vfs.entries[path];
	if (!node) return pack([warn(`rm: no se puede borrar '${name}': No existe`)], vfs);
	if (node.kind === "dir" && !recursive) return pack([warn(`rm: no se puede borrar '${name}': Es un directorio`)], vfs);
	const entries = { ...vfs.entries };
	for (const key of Object.keys(entries)) if (key === path || key.startsWith(`${path}/`)) delete entries[key];
	return {
		lines: [dim("simulación: borrado solo dentro de esta consola.")],
		stdout: "",
		vfs: {
			...vfs,
			entries
		}
	};
}
function transfer(kind, args, vfs) {
	const [from, to] = args.filter((arg) => !arg.startsWith("-"));
	if (!from || !to) return pack([warn(`uso: ${kind} origen destino`)], vfs);
	const src = resolvePath(vfs, from);
	const dest = resolvePath(vfs, to);
	const node = vfs.entries[src];
	if (!node || node.kind !== "file") return pack([warn(`${kind}: no se puede acceder a '${from}'`)], vfs);
	const entries = {
		...vfs.entries,
		[dest]: {
			kind: "file",
			text: node.text
		}
	};
	if (kind === "mv") delete entries[src];
	return {
		lines: [],
		stdout: "",
		vfs: {
			...vfs,
			entries
		}
	};
}
function sliceEnds(kind, args, vfs, stdin) {
	const nFlag = args.indexOf("-n");
	const count = nFlag >= 0 ? Number(args[nFlag + 1] ?? "10") : 10;
	const file = args.filter((arg) => !arg.startsWith("-") && arg !== args[nFlag + 1]).at(-1);
	const body = file ? readFile(vfs, file) : stdin;
	if (body == null) return pack([warn(`uso: ${kind} [-n N] archivo`)], vfs);
	const rows = body.split("\n");
	return pack((kind === "head" ? rows.slice(0, count) : rows.slice(-count)).map((line) => text(line)), vfs);
}
function wc(args, vfs, stdin) {
	const file = args.filter((arg) => !arg.startsWith("-")).at(-1);
	const body = file ? readFile(vfs, file) : stdin;
	if (body == null) return pack([warn("uso: wc -l archivo")], vfs);
	const lines = body.split("\n").filter((line, index, all) => line !== "" || index < all.length - 1).length;
	return pack([text(`${lines} ${file ?? ""}`.trim())], vfs);
}
function grep(args, vfs, stdin) {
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
		if ((sensitive ? line : line.toLowerCase()).includes(needle) === invert) return [];
		return [text(numbers ? `${index + 1}:${line}` : line)];
	});
	return pack(hits.length ? hits : [dim("sin coincidencias")], vfs);
}
function find(args, vfs) {
	const nameFlag = args.indexOf("-name");
	const pattern = nameFlag >= 0 ? args[nameFlag + 1]?.replaceAll("*", "") ?? "" : "";
	return pack(Object.keys(vfs.entries).filter((path) => !pattern || path.includes(pattern)).slice(0, 30).map((path) => text(path)), vfs);
}
function readFile(vfs, raw) {
	const node = vfs.entries[resolvePath(vfs, raw)];
	return node?.kind === "file" ? node.text : null;
}
function resolveBin(bin, id, vfs) {
	if (SHARED.includes(bin) || vfs.pkgs.includes(bin) || OWNED[bin]?.homes.includes(id)) return `/usr/bin/${bin}`;
	return null;
}
function children(vfs, dir) {
	const prefix = dir === "/" ? "/" : `${dir}/`;
	const names = /* @__PURE__ */ new Set();
	for (const key of Object.keys(vfs.entries)) {
		if (!key.startsWith(prefix) || key === dir) continue;
		const rest = key.slice(prefix.length);
		if (!rest || rest.includes("/")) continue;
		names.add(rest);
	}
	return [...names].sort();
}
function resolvePath(vfs, input) {
	const expanded = input === "~" || input.startsWith("~/") ? vfs.home + input.slice(1) : input;
	const absolute = expanded.startsWith("/") ? expanded : `${vfs.cwd}/${expanded}`;
	const stack = [];
	for (const part of absolute.split("/")) {
		if (!part || part === ".") continue;
		if (part === "..") stack.pop();
		else stack.push(part);
	}
	return `/${stack.join("/")}`;
}
function needSudo(sudo, lines, vfs) {
	if (!sudo) return pack([warn("hace falta sudo.")], vfs);
	return pack(lines, vfs);
}
function pack(lines, vfs) {
	return {
		lines,
		vfs,
		stdout: lines.filter((line) => line.tone === "text").map((line) => line.text).join("\n")
	};
}
function splitChain(raw) {
	const parts = [];
	let cur = "";
	let quote = null;
	for (let i = 0; i < raw.length; i++) {
		const ch = raw[i];
		if (quote) {
			if (ch === quote) quote = null;
			cur += ch;
			continue;
		}
		if (ch === "'" || ch === "\"") {
			quote = ch;
			cur += ch;
			continue;
		}
		const two = raw.slice(i, i + 2);
		if (two === "&&" || two === "||") {
			if (cur.trim()) parts.push({
				cmd: cur.trim(),
				next: two
			});
			cur = "";
			i += 1;
			continue;
		}
		if (ch === ";") {
			if (cur.trim()) parts.push({
				cmd: cur.trim(),
				next: ";"
			});
			cur = "";
			continue;
		}
		cur += ch;
	}
	if (cur.trim()) parts.push({
		cmd: cur.trim(),
		next: null
	});
	return parts.length ? parts : [{
		cmd: raw,
		next: null
	}];
}
function splitPipes(raw) {
	const out = [];
	let cur = "";
	let quote = null;
	for (const ch of raw) {
		if (quote) {
			if (ch === quote) quote = null;
			cur += ch;
			continue;
		}
		if (ch === "'" || ch === "\"") {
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
function splitRedir(raw) {
	let quote = null;
	for (let i = 0; i < raw.length; i++) {
		const ch = raw[i];
		if (quote) {
			if (ch === quote) quote = null;
			continue;
		}
		if (ch === "'" || ch === "\"") {
			quote = ch;
			continue;
		}
		if (ch === ">") {
			const op = raw[i + 1] === ">" ? ">>" : ">";
			return {
				cmd: raw.slice(0, i).trim(),
				op,
				target: raw.slice(i + op.length).trim() || null
			};
		}
	}
	return {
		cmd: raw.trim(),
		op: null,
		target: null
	};
}
function splitArgs(raw) {
	const out = [];
	let cur = "";
	let quote = null;
	for (const ch of raw) {
		if (quote) {
			if (ch === quote) {
				quote = null;
				continue;
			}
			cur += ch;
			continue;
		}
		if (ch === "'" || ch === "\"") {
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
function expand(token, vfs) {
	return token.replace(/\$\{([^}]+)\}|\$([A-Za-z_][A-Za-z0-9_]*)/g, (_, braced, plain) => vfs.env[braced || plain] ?? "").replace(/^~(?=\/|$)/, vfs.home);
}
var DIRS = [
	"fundamentos",
	"sistema",
	"distros"
];
function cwdPath(cwd) {
	if (cwd.kind === "dir") return cwd.id === "home" ? "~" : `~/${cwd.id}`;
	const page = getPage(cwd.id);
	return `~/${page ? dirForGroup(page.group) : "sistema"}/${cwd.id}`;
}
function parent(cwd) {
	if (cwd.kind === "page") {
		const page = getPage(cwd.id);
		return {
			kind: "dir",
			id: page ? dirForGroup(page.group) : "home"
		};
	}
	if (cwd.id === "home") return cwd;
	return {
		kind: "dir",
		id: "home"
	};
}
function step(cwd, name) {
	if (name === "." || name === "") return cwd;
	if (name === "..") return parent(cwd);
	if (name === "~") return {
		kind: "dir",
		id: "home"
	};
	if (cwd.kind === "dir" && cwd.id === "home" && DIRS.includes(name)) return {
		kind: "dir",
		id: name
	};
	const pageId = resolvePageId(name);
	if (!pageId) return { error: `no existe: ${name}` };
	const page = getPage(pageId);
	if (!page) return { error: `no existe: ${name}` };
	if (cwd.kind === "dir" && cwd.id !== "home" && dirForGroup(page.group) !== cwd.id) return { error: `no está en este directorio: ${name}` };
	return {
		kind: "page",
		id: pageId
	};
}
function walk(cwd, raw) {
	if (raw === "~" || raw === "") return {
		kind: "dir",
		id: "home"
	};
	let cursor = raw.startsWith("~/") || raw === "~" ? {
		kind: "dir",
		id: "home"
	} : cwd;
	const body = raw.replace(/^~\//, "").replace(/^~$/, "");
	if (!body) return cursor;
	for (const part of body.split("/").filter(Boolean)) {
		const next = step(cursor, part);
		if ("error" in next) return next;
		cursor = next;
	}
	return cursor;
}
function pageLines(page) {
	const lines = [
		{
			tone: "title",
			text: `${page.name}(${page.section})  ${page.title}`
		},
		{
			tone: "text",
			text: page.blurb
		},
		{
			tone: "text",
			text: ""
		}
	];
	for (const block of page.blocks) lines.push(...renderBlock(block));
	lines.push({
		tone: "dim",
		text: "escribe gui para leerlo en el escritorio."
	});
	return lines;
}
function renderBlock(block) {
	switch (block.kind) {
		case "h": return [{
			tone: "text",
			text: ""
		}, {
			tone: "title",
			text: block.text.toUpperCase()
		}];
		case "p": return [{
			tone: "text",
			text: block.text
		}];
		case "pre": return block.text.split("\n").map((text) => ({
			tone: "cmd",
			text
		}));
		case "ul": return block.items.map((item) => ({
			tone: "text",
			text: `  · ${item}`
		}));
		case "note": return [{
			tone: "warn",
			text: block.tone === "warn" ? `! ${block.text}` : `* ${block.text}`
		}];
		case "cmds": return block.items.flatMap((item) => [{
			tone: "cmd",
			text: `$ ${item.cmd}`
		}, {
			tone: "dim",
			text: `  ${item.desc}`
		}]);
		case "kv": return block.rows.map((row) => ({
			tone: "text",
			text: `${row.k.padEnd(16)} ${row.v}`
		}));
		case "ext": return [{
			tone: "dim",
			text: `${block.label}: ${block.href}`
		}];
	}
}
function list(cwd) {
	if (cwd.kind === "page") return [{
		tone: "text",
		text: "man"
	}];
	if (cwd.id === "home") return [{
		tone: "text",
		text: "fundamentos/  sistema/  distros/"
	}];
	return [{
		tone: "text",
		text: pagesIn(cwd.id).map((page) => page.id).join("  ")
	}];
}
function runCommand(raw, cwd, ctx) {
	const line = raw.trim();
	if (!line) return {
		lines: [],
		cwd
	};
	if (line.includes("|")) return {
		cwd,
		lines: [{
			tone: "warn",
			text: "aquí no hay tuberías. en una shell de verdad, | une la salida de una orden con la entrada de otra. mira la página texto."
		}]
	};
	const parts = line.split(/\s+/);
	const cmd = parts[0] ?? "";
	const args = parts.slice(1);
	const lower = cmd.toLowerCase();
	if (lower === "sudo") return {
		cwd,
		lines: [{
			tone: "warn",
			text: "aquí no hay root. en tu máquina, sudo ejecuta una orden como administrador. mira permisos."
		}]
	};
	if (lower === "rm") return {
		cwd,
		lines: [{
			tone: "warn",
			text: "esto no es tu disco. en uno de verdad, rm no pregunta y no hay papelera."
		}]
	};
	if (lower === "help" || lower === "ayuda") return {
		cwd,
		lines: [
			{
				tone: "title",
				text: "órdenes de este lector"
			},
			{
				tone: "cmd",
				text: "ls                 listar el directorio"
			},
			{
				tone: "cmd",
				text: "cd ruta            entrar a fundamentos, sistema, distros o una página"
			},
			{
				tone: "cmd",
				text: "cat [página]       volcar una página"
			},
			{
				tone: "cmd",
				text: "man tema           abrir el manual de un tema"
			},
			{
				tone: "cmd",
				text: "pwd                ruta de este lector"
			},
			{
				tone: "cmd",
				text: "buscar texto       buscar en el manual"
			},
			{
				tone: "cmd",
				text: "nota texto         guardar una nota en la página actual"
			},
			{
				tone: "cmd",
				text: "notas              listar notas"
			},
			{
				tone: "cmd",
				text: "practica distro    consola de esa distro (ubuntu, debian, fedora…)"
			},
			{
				tone: "cmd",
				text: "gui                volver al escritorio"
			},
			{
				tone: "cmd",
				text: "clear              limpiar"
			},
			{
				tone: "dim",
				text: "whoami, uname, date y echo también responden."
			}
		]
	};
	if (lower === "clear") return {
		cwd,
		lines: [],
		effect: { type: "clear" }
	};
	if (lower === "gui" || lower === "escritorio") return {
		cwd,
		lines: [],
		effect: { type: "gui" }
	};
	if (lower === "pwd") return {
		cwd,
		lines: [{
			tone: "text",
			text: cwdPath(cwd)
		}]
	};
	if (lower === "whoami") return {
		cwd,
		lines: [{
			tone: "text",
			text: "meow"
		}]
	};
	if (lower === "hostname") return {
		cwd,
		lines: [{
			tone: "text",
			text: "manual"
		}]
	};
	if (lower === "uname") return {
		cwd,
		lines: [{
			tone: "text",
			text: "Meow Terminal 1.0 estudio Linux manual x86_64"
		}]
	};
	if (lower === "date") return {
		cwd,
		lines: [{
			tone: "text",
			text: (/* @__PURE__ */ new Date()).toLocaleString("es-MX", { hour12: false })
		}]
	};
	if (lower === "echo") return {
		cwd,
		lines: [{
			tone: "text",
			text: args.join(" ")
		}]
	};
	if (lower === "ls") return {
		cwd,
		lines: list(cwd)
	};
	if (lower === "cd") {
		const target = walk(cwd, args.join(" ") || "~");
		if ("error" in target) return {
			cwd,
			lines: [{
				tone: "warn",
				text: target.error
			}]
		};
		return {
			cwd: target,
			lines: [],
			effect: target.kind === "page" ? {
				type: "page",
				id: target.id
			} : void 0
		};
	}
	if (lower === "cat") {
		if (args.length === 0 || args[0] === "man") {
			if (cwd.kind !== "page") return {
				cwd,
				lines: [{
					tone: "warn",
					text: "es un directorio. cd a una página o usa cat tema."
				}]
			};
			const page = getPage(cwd.id);
			return page ? {
				cwd,
				lines: pageLines(page)
			} : {
				cwd,
				lines: [{
					tone: "warn",
					text: "página perdida."
				}]
			};
		}
		const target = walk(cwd, args.join(" "));
		if ("error" in target) return {
			cwd,
			lines: [{
				tone: "warn",
				text: target.error
			}]
		};
		if (target.kind !== "page") return {
			cwd,
			lines: [{
				tone: "warn",
				text: "es un directorio."
			}]
		};
		const page = getPage(target.id);
		return page ? {
			cwd,
			lines: pageLines(page),
			effect: {
				type: "page",
				id: page.id
			}
		} : {
			cwd,
			lines: [{
				tone: "warn",
				text: "no está."
			}]
		};
	}
	if (lower === "man") {
		const topic = args.join(" ");
		if (!topic) {
			const current = getPage(ctx.pageId);
			return current ? {
				cwd,
				lines: pageLines(current)
			} : {
				cwd,
				lines: [{
					tone: "warn",
					text: "uso: man tema"
				}]
			};
		}
		if (topic.startsWith("-k") || topic === "apropos") return {
			cwd,
			lines: searchLines(args[0] === "-k" ? args.slice(1).join(" ") : "")
		};
		const id = resolvePageId(topic);
		const page = id ? getPage(id) : void 0;
		if (!page) return {
			cwd,
			lines: [{
				tone: "warn",
				text: `no hay manual para «${topic}». prueba buscar.`
			}]
		};
		return {
			cwd,
			lines: pageLines(page),
			effect: {
				type: "page",
				id: page.id
			}
		};
	}
	if (lower === "buscar" || lower === "search") return {
		cwd,
		lines: searchLines(args.join(" "))
	};
	if (lower === "nota") {
		const text = args.join(" ").trim();
		if (!text) return {
			cwd,
			lines: [{
				tone: "warn",
				text: "uso: nota lo que quieras recordar"
			}]
		};
		if (text.length > 2e3) return {
			cwd,
			lines: [{
				tone: "warn",
				text: "máximo 2000 caracteres."
			}]
		};
		const pageId = cwd.kind === "page" ? cwd.id : ctx.pageId;
		return {
			cwd,
			lines: [{
				tone: "text",
				text: `nota guardada en ${pageId}.`
			}],
			effect: {
				type: "note",
				pageId,
				text
			}
		};
	}
	if (lower === "notas") {
		const scoped = cwd.kind === "page" ? ctx.notes.filter((note) => note.pageId === cwd.id) : ctx.notes;
		if (scoped.length === 0) return {
			cwd,
			lines: [{
				tone: "dim",
				text: "no hay notas aquí."
			}]
		};
		return {
			cwd,
			lines: scoped.slice(0, 30).map((note) => ({
				tone: "text",
				text: `[${note.pageId}] ${note.text}`
			}))
		};
	}
	if (lower === "practica" || lower === "práctica" || lower === "distro") {
		const id = (args[0] ?? "").toLowerCase();
		if (!isDistro(id)) return {
			cwd,
			lines: [{
				tone: "warn",
				text: "uso: practica ubuntu|debian|fedora|arch|redhat|opensuse|mint|alpine"
			}]
		};
		return {
			cwd,
			lines: [],
			effect: {
				type: "practice",
				id
			}
		};
	}
	if ([
		"pacman",
		"apt",
		"dnf",
		"zypper",
		"apk",
		"systemctl",
		"chmod",
		"chown"
	].includes(lower)) return {
		cwd,
		lines: [{
			tone: "warn",
			text: `${lower} no corre en el lector del manual. escribe practica ${lower === "pacman" ? "arch" : lower === "dnf" ? "fedora" : lower === "zypper" ? "opensuse" : lower === "apk" ? "alpine" : "ubuntu"} para ensayarlo.`
		}]
	};
	return {
		cwd,
		lines: [{
			tone: "warn",
			text: `orden no encontrada: ${cmd}. escribe help.`
		}]
	};
}
function searchLines(query) {
	const q = norm(query);
	if (!q) return [{
		tone: "warn",
		text: "uso: buscar palabra"
	}];
	const hits = searchManual(q);
	if (hits.length === 0) return [{
		tone: "dim",
		text: "nada coincide."
	}];
	return hits.map((hit) => ({
		tone: "text",
		text: `${hit.id.padEnd(12)} ${hit.snippet}`
	}));
}
var MAX = 2e3;
var useMeow = create()(persist((set, get) => ({
	pageId: "inicio",
	mode: "gui",
	notes: [],
	draft: "",
	practice: null,
	cursorShape: "block",
	cursorBlink: true,
	setPage: (pageId) => set({ pageId }),
	setMode: (mode) => set({ mode }),
	setDraft: (draft) => set({ draft }),
	setPractice: (practice) => set({ practice }),
	setCursorShape: (cursorShape) => set({ cursorShape }),
	setCursorBlink: (cursorBlink) => set({ cursorBlink }),
	addNote: (pageId, text) => {
		const clean = text.trim();
		if (!clean || clean.length > MAX) return null;
		const note = {
			id: crypto.randomUUID(),
			pageId,
			text: clean,
			createdAt: Date.now(),
			updatedAt: Date.now()
		};
		set({ notes: [note, ...get().notes] });
		return note.id;
	},
	updateNote: (id, text) => {
		const clean = text.trim();
		if (clean.length > MAX) return;
		set({ notes: get().notes.flatMap((note) => {
			if (note.id !== id) return [note];
			if (!clean) return [];
			return [{
				...note,
				text: clean,
				updatedAt: Date.now()
			}];
		}) });
	},
	removeNote: (id) => set({ notes: get().notes.filter((note) => note.id !== id) })
}), {
	name: "meow-terminal",
	skipHydration: true,
	partialize: (state) => ({
		pageId: state.pageId,
		mode: state.mode,
		notes: state.notes,
		cursorShape: state.cursorShape,
		cursorBlink: state.cursorBlink
	})
}));
function openPage(id) {
	if (!getPage(id)) return;
	useMeow.getState().setPage(id);
	useMeow.getState().setMode("gui");
	const next = `#/${id}`;
	if (window.location.hash !== next) window.location.hash = next;
}
var INTRO = [
	{
		tone: "title",
		text: "MEOW TERMINAL  ·  manual de Linux"
	},
	{
		tone: "text",
		text: "Lector de estudio. No ejecuta órdenes en tu máquina."
	},
	{
		tone: "dim",
		text: "help · man linux · practica ubuntu"
	},
	{
		tone: "text",
		text: ""
	}
];
var SHAPES = [
	{
		id: "block",
		label: "Bloque"
	},
	{
		id: "beam",
		label: "Barra"
	},
	{
		id: "underline",
		label: "Subrayado"
	}
];
function CliView({ cwd, setCwd }) {
	const pageId = useMeow((state) => state.pageId);
	const notes = useMeow((state) => state.notes);
	const setMode = useMeow((state) => state.setMode);
	const addNote = useMeow((state) => state.addNote);
	const setPractice = useMeow((state) => state.setPractice);
	const practice = useMeow((state) => state.practice);
	const shape = useMeow((state) => state.cursorShape);
	const blink = useMeow((state) => state.cursorBlink);
	const setCursorShape = useMeow((state) => state.setCursorShape);
	const setCursorBlink = useMeow((state) => state.setCursorBlink);
	const distro = practice && isDistro(practice) ? practice : null;
	const [lines, setLines] = (0, import_react.useState)(() => distro ? bootLines(distro) : INTRO);
	const [vfs, setVfs] = (0, import_react.useState)(() => distro ? freshVfs(distro) : null);
	const [value, setValue] = (0, import_react.useState)("");
	const [pos, setPos] = (0, import_react.useState)(0);
	const inputRef = (0, import_react.useRef)(null);
	const endRef = (0, import_react.useRef)(null);
	const history = (0, import_react.useRef)([]);
	const cursor = (0, import_react.useRef)(-1);
	const seen = (0, import_react.useRef)(practice);
	(0, import_react.useEffect)(() => {
		if (seen.current === practice) return;
		seen.current = practice;
		if (practice && isDistro(practice)) {
			setVfs(freshVfs(practice));
			setLines(bootLines(practice));
		} else {
			setVfs(null);
			setLines(INTRO);
		}
		setValue("");
		setPos(0);
	}, [practice]);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
	}, [distro]);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({ block: "end" });
	}, [lines]);
	function place(next) {
		setValue(next);
		setPos(next.length);
		requestAnimationFrame(() => inputRef.current?.setSelectionRange(next.length, next.length));
	}
	function submit(raw) {
		const trimmed = raw.trim();
		if (!trimmed) return;
		history.current.push(trimmed);
		cursor.current = -1;
		if (distro && vfs) {
			const where = practiceWhere(distro, vfs);
			const result = runPractice(trimmed, distro, vfs);
			if (result.effect === "clear") setLines([]);
			else if (result.effect === "gui") setMode("gui");
			else if (result.effect === "manual") setPractice(null);
			else if (result.effect && typeof result.effect === "object") setPractice(result.effect.practice);
			else setLines((prev) => [
				...prev,
				{
					tone: "cmd",
					text: `${where.host}:${where.path}$ ${trimmed}`
				},
				...result.lines,
				{
					tone: "text",
					text: ""
				}
			]);
			if (result.effect !== "manual" && !(result.effect && typeof result.effect === "object")) setVfs(result.vfs);
			place("");
			return;
		}
		const result = runCommand(trimmed, cwd, {
			pageId,
			notes
		});
		if (result.effect?.type === "clear") setLines([]);
		else if (result.effect?.type === "practice") setPractice(result.effect.id);
		else setLines((prev) => [
			...prev,
			{
				tone: "cmd",
				text: `${cwdPath(cwd)}$ ${trimmed}`
			},
			...result.lines,
			{
				tone: "text",
				text: ""
			}
		]);
		setCwd(result.cwd);
		if (result.effect?.type === "page") openPage(result.effect.id);
		if (result.effect?.type === "note") addNote(result.effect.pageId, result.effect.text);
		if (result.effect?.type === "gui") setMode("gui");
		place("");
	}
	const where = distro && vfs ? practiceWhere(distro, vfs) : {
		host: "meow@manual",
		path: cwdPath(cwd)
	};
	const under = value.slice(pos, pos + 1);
	const before = value.slice(0, pos);
	const after = shape === "block" ? value.slice(pos + (under ? 1 : 0)) : value.slice(pos);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "cli",
		"aria-label": distro ? `Consola de práctica de ${distro}` : "Terminal del manual",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cli-log",
			children: [lines.map((line, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `cli-line ${line.tone}`,
				children: line.text || " "
			}, `${index}-${line.text.slice(0, 12)}`)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "cli-form",
			onSubmit: (event) => {
				event.preventDefault();
				submit(value);
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "cursor-bar",
				role: "group",
				"aria-label": "Cursor, como en Konsole",
				children: [SHAPES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn",
					"aria-pressed": shape === item.id,
					onClick: () => setCursorShape(item.id),
					children: item.label
				}, item.id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn",
					"aria-pressed": blink,
					onClick: () => setCursorBlink(!blink),
					children: "Parpadeo"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "cli-entry",
				onClick: () => inputRef.current?.focus(),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "cli-visual",
						"aria-hidden": "true",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-primary",
								children: where.host
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-muted",
								children: [":", where.path]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "$ " }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: before }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `kcursor shape-${shape}${blink ? " is-blink opt-in" : ""}`,
								children: shape === "block" ? under || " " : ""
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: after })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						className: "sr",
						htmlFor: "orden",
						children: "Orden"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "orden",
						ref: inputRef,
						className: "cli-ghost",
						value,
						autoCapitalize: "off",
						autoCorrect: "off",
						spellCheck: false,
						enterKeyHint: "send",
						placeholder: "",
						onChange: (event) => {
							setValue(event.target.value);
							setPos(event.target.selectionStart ?? event.target.value.length);
						},
						onSelect: (event) => setPos(event.currentTarget.selectionStart ?? 0),
						onKeyUp: (event) => setPos(event.currentTarget.selectionStart ?? 0),
						onClick: (event) => setPos(event.currentTarget.selectionStart ?? 0),
						onKeyDown: (event) => {
							if (event.key === "ArrowUp") {
								event.preventDefault();
								if (history.current.length === 0) return;
								const next = cursor.current < 0 ? history.current.length - 1 : Math.max(0, cursor.current - 1);
								cursor.current = next;
								place(history.current[next] ?? "");
							} else if (event.key === "ArrowDown") {
								event.preventDefault();
								if (cursor.current < 0) return;
								const next = cursor.current + 1;
								if (next >= history.current.length) {
									cursor.current = -1;
									place("");
								} else {
									cursor.current = next;
									place(history.current[next] ?? "");
								}
							}
						}
					})
				]
			})]
		})]
	});
}
function ManView({ page }) {
	const setDraft = useMeow((state) => state.setDraft);
	const [copied, setCopied] = (0, import_react.useState)(null);
	async function copy(key, cmd) {
		if (!await writeClipboard(cmd)) {
			setCopied(null);
			return;
		}
		setCopied(key);
		window.setTimeout(() => setCopied((current) => current === key ? null : current), 1400);
	}
	function annotate(cmd) {
		const current = useMeow.getState().draft.trim();
		const line = `$ ${cmd}`;
		setDraft(current ? `${current}\n${line}` : line);
		const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		document.getElementById("notas")?.scrollIntoView({
			behavior: reduce ? "auto" : "smooth",
			block: "start"
		});
		document.getElementById("nota-draft")?.focus();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "article",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "man-head",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						page.name,
						"(",
						page.section,
						")"
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Meow Terminal" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						page.name,
						"(",
						page.section,
						")"
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rule" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "page-title",
				children: page.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "blurb",
				children: page.blurb
			}),
			page.group === "distros" && isDistro(page.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "practice-cta",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Consola de ejercicios de esta distro. No ejecuta nada en tu máquina." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn",
					onClick: () => {
						useMeow.getState().setPractice(page.id);
						useMeow.getState().setMode("cli");
					},
					children: "Practicar consola"
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "prose",
				children: page.blocks.map((block, index) => {
					if (block.kind === "h") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: block.text }, index);
					if (block.kind === "p") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: block.text }, index);
					if (block.kind === "pre") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
						className: "ascii",
						children: block.text
					}, index);
					if (block.kind === "ul") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: block.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item)) }, index);
					if (block.kind === "note") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: block.tone === "warn" ? "callout warn" : "callout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: block.tone === "warn" ? "Cuidado" : "Nota" }), block.text]
					}, index);
					if (block.kind === "kv") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "kv",
						children: block.rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: row.k }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: row.v })] }, row.k))
					}, index);
					if (block.kind === "ext") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "ext",
						href: block.href,
						target: "_blank",
						rel: "noreferrer",
						children: [block.label, " ↗"]
					}, index);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "cmd-list",
						children: block.items.map((item, cmdIndex) => {
							const key = `${index}-${cmdIndex}`;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "cmd-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "cmd-code",
										children: ["$ ", item.cmd]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "cmd-desc",
										children: item.desc
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "cmd-actions",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "mini",
											onClick: () => void copy(key, item.cmd),
											children: copied === key ? "Listo" : "Copiar"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "mini",
											onClick: () => annotate(item.cmd),
											children: "Anotar"
										})]
									})
								]
							}, key);
						})
					}, index);
				})
			}),
			page.related.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "related",
				"aria-label": "Páginas relacionadas",
				children: page.related.map((id) => {
					const related = getPage(id);
					if (!related) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn",
						onClick: () => openPage(id),
						children: related.title
					}, id);
				})
			}) : null
		]
	});
}
async function writeClipboard(text) {
	try {
		if (navigator.clipboard?.writeText) {
			await navigator.clipboard.writeText(text);
			return true;
		}
	} catch {}
	try {
		const area = document.createElement("textarea");
		area.value = text;
		area.setAttribute("readonly", "");
		area.style.position = "fixed";
		area.style.top = "0";
		area.style.left = "0";
		area.style.opacity = "0";
		document.body.appendChild(area);
		area.focus();
		area.select();
		area.setSelectionRange(0, text.length);
		const ok = document.execCommand("copy");
		area.remove();
		return ok;
	} catch {
		return false;
	}
}
function ManualNav({ onPick }) {
	const pageId = useMeow((state) => state.pageId);
	const notes = useMeow((state) => state.notes);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "Índice del manual",
		children: GROUPS.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "side-label",
			children: group.label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "nav-list",
			children: PAGES.filter((page) => page.group === group.id).map((page) => {
				const count = notes.filter((note) => note.pageId === page.id).length;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "nav-btn",
					"aria-current": page.id === pageId ? "page" : void 0,
					onClick: () => {
						openPage(page.id);
						onPick?.();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: page.title }), count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "badge",
						children: count
					}) : null]
				}) }, page.id);
			})
		})] }, group.id))
	});
}
var when = new Intl.DateTimeFormat("es-MX", {
	dateStyle: "medium",
	timeStyle: "short"
});
function NotesPanel({ pageId }) {
	const notes = useMeow((state) => state.notes);
	const draft = useMeow((state) => state.draft);
	const setDraft = useMeow((state) => state.setDraft);
	const addNote = useMeow((state) => state.addNote);
	const updateNote = useMeow((state) => state.updateNote);
	const removeNote = useMeow((state) => state.removeNote);
	const [all, setAll] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const page = getPage(pageId);
	const visible = (all ? notes : notes.filter((note) => note.pageId === pageId)).slice().sort((a, b) => b.updatedAt - a.updatedAt);
	function onSubmit(event) {
		event.preventDefault();
		const clean = draft.trim();
		if (!clean) return;
		if (clean.length > 2e3) {
			setError("Máximo 2000 caracteres.");
			return;
		}
		if (!addNote(pageId, clean)) {
			setError("No se pudo guardar la nota.");
			return;
		}
		setDraft("");
		setError("");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "notes",
		id: "notas",
		"aria-labelledby": "notas-titulo",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				id: "notas-titulo",
				children: ["Notas · ", page?.title ?? pageId]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "empty-note",
				children: "Se quedan en este navegador. Sirven para un comando, una duda o algo que quieras probar en tu máquina."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "note-form",
				onSubmit,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "sr",
						htmlFor: "nota-draft",
						children: ["Nueva nota en ", page?.title ?? "esta página"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "nota-draft",
						value: draft,
						onChange: (event) => setDraft(event.target.value),
						rows: 3,
						maxLength: 2e3,
						placeholder: "Anotar en esta página…"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "form-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "btn",
							children: "Guardar nota"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "btn",
							"aria-pressed": all,
							onClick: () => setAll((value) => !value),
							children: all ? "Solo esta página" : "Ver todas"
						})]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "check",
						children: error
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "check",
						children: [visible.length, " en vista"]
					})
				]
			}),
			visible.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "empty-note",
				children: "Todavía no hay notas aquí."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "note-list",
				children: visible.map((note) => {
					const owner = getPage(note.pageId);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "note-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "note-meta",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: when.format(note.updatedAt) }), all && owner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-btn",
									onClick: () => openPage(owner.id),
									children: owner.title
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "text-btn",
									onClick: () => removeNote(note.id),
									children: "Borrar"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								"aria-label": `Nota del ${when.format(note.updatedAt)}`,
								defaultValue: note.text,
								maxLength: 2e3,
								onBlur: (event) => updateNote(note.id, event.target.value)
							}, `${note.id}-${note.updatedAt}`),
							all ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "text-btn",
								onClick: () => removeNote(note.id),
								children: "Borrar"
							}) : null
						]
					}, note.id);
				})
			})
		]
	});
}
function SearchDialog({ open, onOpenChange }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [active, setActive] = (0, import_react.useState)(0);
	const hits = (0, import_react.useMemo)(() => searchManual(query), [query]);
	(0, import_react.useEffect)(() => {
		if (open) {
			setQuery("");
			setActive(0);
		}
	}, [open]);
	(0, import_react.useEffect)(() => {
		setActive(0);
	}, [query]);
	function choose(id) {
		openPage(id);
		onOpenChange(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		modal: false,
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overlay",
			"aria-hidden": "true",
			onPointerDown: (event) => {
				event.preventDefault();
				event.stopPropagation();
				onOpenChange(false);
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "palette",
			onCloseAutoFocus: (event) => event.preventDefault(),
			onKeyDown: (event) => {
				if (event.key === "ArrowDown") {
					event.preventDefault();
					setActive((value) => Math.min(value + 1, Math.max(hits.length - 1, 0)));
				} else if (event.key === "ArrowUp") {
					event.preventDefault();
					setActive((value) => Math.max(value - 1, 0));
				} else if (event.key === "Enter" && hits[active]) {
					event.preventDefault();
					choose(hits[active].id);
				}
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
					className: "sr",
					children: "Buscar en el manual"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
					className: "sr",
					children: "Escribe un comando, una distro o un tema."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					autoFocus: true,
					value: query,
					onChange: (event) => setQuery(event.target.value),
					placeholder: "Buscar: apt, wayland, permisos…",
					"aria-label": "Buscar en el manual"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "hit-list",
					children: hits.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "empty-note",
						children: "Nada coincide. Prueba con apt, wayland o permisos."
					}) : hits.map((hit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "hit",
						"data-active": index === active,
						onMouseEnter: () => setActive(index),
						onClick: () => choose(hit.id),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								hit.name,
								"(",
								hit.section,
								")"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: hit.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: hit.snippet })
						]
					}) }, hit.id))
				})
			]
		})] })
	});
}
function AppShell() {
	const pageId = useMeow((state) => state.pageId);
	const mode = useMeow((state) => state.mode);
	const setMode = useMeow((state) => state.setMode);
	const setPractice = useMeow((state) => state.setPractice);
	const practice = useMeow((state) => state.practice);
	const [navOpen, setNavOpen] = (0, import_react.useState)(false);
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [cwd, setCwd] = (0, import_react.useState)({
		kind: "dir",
		id: "home"
	});
	const page = getPage(pageId) ?? getPage("inicio");
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		const apply = () => {
			const viewport = window.visualViewport;
			const height = Math.round(viewport?.height ?? window.innerHeight);
			const offset = Math.round(viewport?.offsetTop ?? 0);
			root.style.setProperty("--app-height", `${height}px`);
			root.style.setProperty("--app-offset", `${offset}px`);
		};
		apply();
		window.addEventListener("resize", apply);
		window.visualViewport?.addEventListener("resize", apply);
		window.visualViewport?.addEventListener("scroll", apply);
		return () => {
			window.removeEventListener("resize", apply);
			window.visualViewport?.removeEventListener("resize", apply);
			window.visualViewport?.removeEventListener("scroll", apply);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		let cancel = false;
		(async () => {
			await useMeow.persist.rehydrate();
			if (cancel) return;
			const hash = window.location.hash.replace(/^#\/?/, "");
			if (hash && getPage(hash)) {
				useMeow.getState().setPage(hash);
				useMeow.getState().setMode("gui");
				return;
			}
			if (!getPage(useMeow.getState().pageId)) useMeow.getState().setPage("inicio");
		})();
		const onHash = () => {
			const hash = window.location.hash.replace(/^#\/?/, "");
			if (hash && getPage(hash)) {
				useMeow.getState().setPage(hash);
				useMeow.getState().setMode("gui");
			}
		};
		window.addEventListener("hashchange", onHash);
		return () => {
			cancel = true;
			window.removeEventListener("hashchange", onHash);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			const target = event.target;
			const typing = target?.tagName === "INPUT" || target?.tagName === "TEXTAREA" || Boolean(target?.isContentEditable);
			if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
				event.preventDefault();
				setSearchOpen(true);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	(0, import_react.useEffect)(() => {
		if (navOpen || searchOpen) return;
		const body = document.body;
		if (body.style.pointerEvents === "none") body.style.pointerEvents = "";
		if (body.style.position === "fixed") {
			body.style.position = "";
			body.style.top = "";
			body.style.left = "";
			body.style.right = "";
			body.style.width = "";
		}
		body.removeAttribute("data-scroll-locked");
	}, [navOpen, searchOpen]);
	function enterCli() {
		if (page) setCwd({
			kind: "page",
			id: page.id
		});
		setPractice(page && page.group === "distros" && isDistro(page.id) ? page.id : null);
		setMode("cli");
	}
	const where = mode === "cli" && practice ? `práctica/${practice}` : mode === "cli" ? cwdPath(cwd) : page ? `~/${dirForGroup(page.group)}/${page.id}` : "~";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "skip",
				href: "#contenido",
				children: "Saltar al contenido"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "icon-btn menu-btn",
						"aria-label": "Abrir índice",
						onClick: () => setNavOpen(true),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MenuIcon, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatMark, { className: "text-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "brand",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Meow Terminal" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "manual de linux" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "pathline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary",
							children: "meow@manual"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [":", where] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "top-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "icon-btn",
							"aria-label": "Buscar",
							onClick: () => setSearchOpen(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchIcon, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mode-switch",
							role: "group",
							"aria-label": "Modo de lectura",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn",
								"aria-pressed": mode === "gui",
								onClick: () => setMode("gui"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-short",
									children: "Doc"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-long",
									children: "Escritorio"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn",
								"aria-pressed": mode === "cli",
								onClick: enterCli,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-short",
									children: "TTY"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mode-long",
									children: "Terminal"
								})]
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "workspace",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "sidebar",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManualNav, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stage",
					id: "contenido",
					children: mode === "gui" && page ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "reader",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManView, { page }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NotesPanel, { pageId: page.id })]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CliView, {
						cwd,
						setCwd
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				modal: false,
				open: navOpen,
				onOpenChange: setNavOpen,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overlay",
					"aria-hidden": "true",
					onPointerDown: (event) => {
						event.preventDefault();
						event.stopPropagation();
						setNavOpen(false);
					}
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: "drawer",
					onOpenAutoFocus: (event) => event.preventDefault(),
					onCloseAutoFocus: (event) => event.preventDefault(),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "drawer-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "side-label",
								children: "Índice"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
								className: "btn",
								children: "Cerrar"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
							className: "sr",
							children: "Páginas del manual"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ManualNav, { onPick: () => setNavOpen(false) })
					]
				})] })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchDialog, {
				open: searchOpen,
				onOpenChange: setSearchOpen
			})
		]
	});
}
function MenuIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 18 18",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M2 4h14M2 9h14M2 14h14",
			stroke: "currentColor",
			strokeWidth: "1.6"
		})
	});
}
function SearchIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "18",
		height: "18",
		viewBox: "0 0 18 18",
		"aria-hidden": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
			cx: "8",
			cy: "8",
			r: "4.5",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "1.6"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M11.5 11.5 L15 15",
			stroke: "currentColor",
			strokeWidth: "1.6"
		})]
	});
}
var SplitComponent = AppShell;
//#endregion
export { SplitComponent as component };
