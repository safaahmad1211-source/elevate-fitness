import { supabase } from "@/integrations/supabase/client";

/**
 * Invokes the Supabase Edge Function `ai-assistant` (secrets stay server-side).
 */
export async function invokeAiAssistant(body: Record<string, unknown>) {
  return supabase.functions.invoke("ai-assistant", { body });
}
