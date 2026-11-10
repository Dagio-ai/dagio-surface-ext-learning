export async function execute({ command, target, ports }) {
  if (command === "copy") return ports.copyRecord(target);
  throw Error("extension_command_unavailable");
}
