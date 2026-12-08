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
