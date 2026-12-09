---
title: How to start making Valheim mods (Windows)
---

# How to start making Valheim mods (Windows)

Hey friends. This is the written version of my video [fill in: YouTube link]. It has every step and every link, so you can go at your own pace.

By the end you'll have a mod called FastNecks that makes every Neck run at 1000 speed.

This guide is for Windows. A macOS setup guide is coming later.

Most of this is setting up your development environment. It's a lot of steps, but you only do it once.

## 1. What you need

- Valheim, installed through Steam
- BepInEx. This is what loads mods into the game.
- An IDE, which is the program you write code in. I'm using Visual Studio Community, it's free.
- The .NET SDK, so you can build your mod. It comes with Visual Studio.
- My mod template, which sets up the project for you

You don't need any coding experience. You also don't need a mod manager, we're installing everything by hand so you can see how it works.

## 2. Install BepInEx

1. Go to [BepInExPack_Valheim by denikson](https://thunderstore.io/c/valheim/p/denikson/BepInExPack_Valheim/) on Thunderstore. Use this one, not the plain BepInEx from GitHub, because this pack is set up for Valheim.
2. Click Download.
3. Extract the zip somewhere outside your game folder.
4. Open your Valheim folder. In Steam, right click Valheim, then Manage, then Browse local files.
5. Open the `BepInExPack_Valheim` folder from the zip. Copy everything inside it into your Valheim folder. Not the folder itself, the stuff inside it.

   **You should now see** a `BepInEx` folder, `winhttp.dll` and `doorstop_config.ini` next to `valheim.exe`.

6. Launch the game once, wait for the main menu, then quit.

**You should now see** new `config` and `plugins` folders inside `BepInEx`, and a `LogOutput.log` file. Open `LogOutput.log`, it should have a line with `Chainloader startup complete`. That means BepInEx is working.

This pack doesn't open a console window by default, so `LogOutput.log` is where you check what BepInEx did.

## 3. Install Visual Studio and .NET

1. Download [Visual Studio Community](https://visualstudio.microsoft.com/vs/community/).
2. In the installer, check **.NET desktop development**. That's the only workload you need, and it installs the .NET SDK too.

**You should now see** your SDK version when you open a new PowerShell window and run:

```powershell
dotnet --list-sdks
```

If it says no SDKs were found, install the [.NET SDK](https://dotnet.microsoft.com/download) yourself, version 8 or newer.

Rider works too if you already use it, the steps are pretty much the same.

## 4. Publicized assemblies

You'll see this in a lot of guides, so here's what it means.

Valheim's code lives in a few DLL files. A lot of that code is private, which means other code isn't allowed to touch it. A publicized assembly is a copy of those DLLs with everything made public. Your mod builds against these copies, so you can use anything in the game's code.

Older guides have you make these by hand with a separate tool, and redo it after every Valheim update. My template does it for you every time you build, with [BepInEx.AssemblyPublicizer](https://github.com/BepInEx/BepInEx.AssemblyPublicizer). You can skip that step.

## 5. How Valheim mods work

- Valheim is made in Unity. All the game's code is C#, inside those DLL files.
- BepInEx starts when the game starts, and loads every mod in `BepInEx\plugins`.
- [Harmony](https://harmony.pardeike.net/articles/patching.html) is what lets your mod change the game's code. It comes with BepInEx.
- With Harmony you pick a method in the game and run your own code before it or after it. Running before is a Prefix. Running after is a Postfix.

So your mod is a DLL, BepInEx loads it, and Harmony patches the game.

There are other ways to add content, like new items and creatures with asset bundles. That's a whole other guide [fill in: link to the adding assets video when it exists].

## 6. Get the template

1. Go to my [Windows mod template](https://github.com/jneb802/valheimModTemplateWindows). Clone it, or click Code, then Download ZIP and extract it. The zip has a folder inside a folder, both called `valheimModTemplateWindows-main`. Open the inner one, that's the one with the `.ps1` files.
2. Open PowerShell in the template folder. In File Explorer, open the folder, click the empty part of the address bar, type `powershell` and press Enter.
3. Run the dependency check:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\check-dependencies.ps1
   ```

   **You should now see** `[OK]` next to every line, and `All dependency checks passed`. If a line says `[MISSING]`, it tells you how to fix it.

4. Run rename-mod with your mod name and your name. I'm calling mine FastNecks:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\rename-mod.ps1 FastNecks YourName
   ```

   **You should now see** `Build succeeded` and then `Done.`

5. Double click `FastNecks.sln` to open it in Visual Studio. If Windows asks which app to use, pick Visual Studio. The first time, Visual Studio asks you to sign in (you can skip it), to pick a theme, and if you trust the folder. Click Trust and continue, it's your own project.
6. Open `Source\Plugin.cs`. This is your mod. The important line is `HarmonyInstance.PatchAll(assembly);`. That tells Harmony to find every patch in your mod and apply it.
7. Build and install:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\build.ps1 -Install
   ```

   **You should now see** `Installed ...\FastNecks.dll to ...\BepInEx\plugins`.

8. Launch the game.

**You should now see** `Loading [FastNecks 1.0.0]` in `BepInEx\LogOutput.log` in your Valheim folder. Your mod is loading. It just doesn't do anything yet.

## 7. Find the game's code

To change the game, you first have to find the code you want to change. For that we use a decompiler. I'm using [ILSpy](https://github.com/icsharpcode/ILSpy/releases), it's free.

On the release page, scroll down to Assets and download the zip with `selfcontained` and `x64` in the name. That one runs without installing another .NET version. Extract it and run `ILSpy.exe`.

1. Open ILSpy. Click File, then Open, and open `assembly_valheim.dll` from:

   ```text
   C:\Program Files (x86)\Steam\steamapps\common\Valheim\valheim_Data\Managed
   ```

2. Click the search button and type `t:Character`, then double click `Character`. Every creature in the game is a Character, including the player.

   **You should now see** these two fields in `Character`:

   ```csharp
   public float m_speed = 10f;
   public float m_runSpeed = 20f;
   ```

   `m_speed` is the normal speed and `m_runSpeed` is the running speed.

3. Now we need a method to patch. `Awake` runs when a creature spawns, so that's a good place to change its speed.

   ```csharp
   protected virtual void Awake()
   ```

   It's `protected`, so normally your mod can't use it. The publicized copy from step 4 is what lets you.

4. How do we know which creature is a Neck? Every creature has a name in `m_name`. The Neck's name is `$enemy_neck`. The name isn't in the code, it's set on the creature in the game files. You can look up names in the [Jotunn English token list](https://valheim-modding.github.io/Jotunn/data/localization/translations/English.html): search for `Neck` and you'll find the row with `$enemy_neck`.

## 8. Write the Harmony patch

Back in Visual Studio, add a new class file called `FastNeckPatch.cs` in the `Source` folder, and replace everything in it with this:

```csharp
using HarmonyLib;

namespace FastNecks
{
    [HarmonyPatch(typeof(Character), nameof(Character.Awake))]
    static class FastNeckPatch
    {
        static void Postfix(Character __instance)
        {
            if (__instance.m_name != "$enemy_neck") return;
            __instance.m_speed = 1000f;
            __instance.m_runSpeed = 1000f;
        }
    }
}
```

- `[HarmonyPatch(typeof(Character), nameof(Character.Awake))]` says which method we're patching, Character Awake.
- `Postfix` means it runs right after Awake.
- `__instance` is the creature that just spawned.
- If it's not a Neck, we stop.
- If it is a Neck, we set its speed and run speed to 1000.

That's the whole mod. The finished version is in the [FastNecks folder](https://github.com/jneb802/valheim-modding-guide/tree/main/FastNecks) of this repo.

## 9. Test it

1. Close the game if it's open. Build and install again:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\build.ps1 -Install
   ```

2. Turn on the game console. In Steam, right-click Valheim, then click Properties. In Launch Options, type `-console`. Close the window. You only do this once.
3. Launch the game and load a world.
4. Press F5 to open the console. Type `devcommands` and press Enter.
5. Type `spawn Neck` and press Enter.

**You should now see** a Neck running way faster than normal.

If nothing changed:
- Check `BepInEx\LogOutput.log` for errors.
- Make sure the new `FastNecks.dll` got copied into `BepInEx\plugins`. Check the date on the file.

## 10. How to undo it

1. Close the game.
2. Delete `FastNecks.dll` from `BepInEx\plugins`.
3. Launch the game and spawn a Neck.

**You should now see** a Neck at normal speed.

## What next

Try changing other creatures, or other values on Character, and see what happens.

If you get stuck, or you wanna share what you made, join my [Discord](https://discord.gg/JBzSW8xJjk). There are a lot of other mod developers there who can help.

More links:
- [Valheim Modding Wiki](https://github.com/Valheim-Modding/Wiki/wiki)
- [Harmony docs](https://harmony.pardeike.net/articles/patching.html)
- [Jotunn docs](https://valheim-modding.github.io/Jotunn/)
