ProjName = "msxdbase";
ProjModules = [ "main", "console", "prompt", "commands", "help", "platform", "dbf" ];
LibModules = [ "system", "bios", "vdp", "print", "input", "dos", "dos_mapper", "memory" ];
Machine = "2";
Target = "DOS2";
// main() nao usa argc/argv: desliga o parser de linha de comando do crt0.
// Ele copia ~40 bytes para o endereco fixo 0xC000 antes de 'main' rodar; com
// o programa maior (CREATE/SET TYPE), _Print_Initialize passou a cair
// exatamente nesse endereco e foi sobrescrito, travando antes de qualquer
// impressao (ver OUTLINE.md, decisao de 2026-12-22).
DOSParseArg = false;
CheckVersion = false;
AppSignature = false;
CompileComplexity = "Default";
DiskSize = "720K";
DiskFiles = [ "data/CLIENTES.DBF", "../resource/PESSOAL.DBF", "../resource/ALUNOS.DBF" ];
const fs = require("fs");
const path = require("path");
const helpFile = "../resource/dbaseII/files/DB8SEMSG.TXT";
if (fs.existsSync(path.resolve(__dirname, helpFile)))
	DiskFiles.push(helpFile);

if (process.platform === "win32")
	DskTool = `${ToolsDir}build/msxtar/msxtar.exe`;
