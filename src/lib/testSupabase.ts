import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://gpvimhosqaboiucspxrv.supabase.co";
const supabaseAnonKey = "sb_publishable_cN1Ow3_RmtYqb6PC1UljTA_4Hdfik5T"!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function test() {
  const { data, error } = await supabase
    .from("decisions")
    .select("*")
    .limit(1);

  if (error) {
    console.error("❌ Error:", error);
  } else {
    console.log("✅ Connected:", data);
  }
}

test();
