# Valheim Modding Starter Guide

The written guide for my video on how to start making Valheim mods on Windows.

Read it here: https://jneb802.github.io/valheim-modding-guide/

`FastNecks` is the finished example mod from the guide. It was made from [valheimModTemplateWindows](https://github.com/jneb802/valheimModTemplateWindows) and makes every Neck run at 1000 speed.

To build it, follow steps 1 to 3 of the guide, then run this in the `FastNecks` folder:

```powershell
powershell -ExecutionPolicy Bypass -File .\build.ps1 -Install
```
