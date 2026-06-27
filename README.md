# RayCast - Shell (Modified)

This modified version of the Shell extension for raycast prevents wasting the precious free 50 AI messages credit we get.

The extension asks the user for the safety of the command to be run by prompting the user or a Local LLM instead of using RayCast's remote AI server to ask the same. This saves the AI credit.

1. Prevents dangerous commands form being run automatically by the agent
2. Saved AI credits by avoid the remote AI, instead prompts the user or a Local LLM.

> # shell
> 
> Execute shell commands from Raycast on macOS and Windows. Run commands inline or toggle the **Use External Terminal** preference to open them in iTerm/kitty/Warp/Ghostty on macOS or in PowerShell, PowerShell 7, or Command Prompt on Windows.
