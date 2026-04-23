import { supabase } from "@/lib/supabaseClient";

export const uploadIdentityDocument = async (
  file: File,
  docType: string,
  userId: string
) => {

  const filePath = `${userId}/${docType}-${Date.now()}-${file.name}`;

  const { error: uploadError } = await supabase.storage
    .from("identity-documents")
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data } = supabase.storage
    .from("identity-documents")
    .getPublicUrl(filePath);

  const fileUrl = data.publicUrl;

  const { error: dbError } = await supabase
    .from("identity_documents")
    .insert({
      user_id: userId,
      document_type: docType,
      file_url: fileUrl
    });

  if (dbError) throw dbError;
  return {
    url: fileUrl,
    path: filePath,
  };
};