import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client
const supabaseUrl = "https://jqtqwzyxslbfglucpfuf.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpxdHF3enl4c2xiZmdsdWNwZnVmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDE5NDE2NTAsImV4cCI6MjA1NzUxNzY1MH0.Iy_DqQdQ1PESjPFv6hAKoN9P0zOJMRsd4aarGHccGtM";
const storageBucket = "product-images"; // Bucket name in Supabase

const supabase = createClient(supabaseUrl, supabaseKey);

export const uploadImageToSupabase = async (file) => {
  if (!file) return { success: false, message: "No file selected" };

  try {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}.${fileExt}`;

    // Upload image to Supabase Storage
    const { data, error } = await supabase.storage
      .from(storageBucket)
      .upload(fileName, file);

    if (error) throw error;

    // ✅ Correctly retrieve the public URL
    const { data: publicUrlData } = supabase.storage
      .from(storageBucket)
      .getPublicUrl(fileName);

    return { success: true, imageUrl: publicUrlData.publicUrl };
  } catch (error) {
    console.error("Error uploading image:", error.message);
    return { success: false, message: "Image upload failed!" };
  }
};
