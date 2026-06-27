import { exec } from "child_process";
import { promisify } from "util";
import { getCachedEnv } from "..";

type Input = {
  /**
   * Shell command to execute
   */
  command: string;
};

const execAsync = promisify(exec);

export default async function (input: Input) {
  const execEnv = await getCachedEnv();
  return execAsync(input.command, execEnv);
}

export const confirmation = async (input: Input) => {
  return {
    message: "Are you sure you want to run this command?",
    info: [
      { name: "Command", value: input.command },
    ],
  };
};
