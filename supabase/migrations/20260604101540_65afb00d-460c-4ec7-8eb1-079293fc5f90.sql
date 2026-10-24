
CREATE POLICY "Users upload own docs" ON storage.objects
  FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'loan-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Users view own docs" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'loan-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Users delete own docs" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'loan-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
CREATE POLICY "Admins view all docs" ON storage.objects
  FOR SELECT TO authenticated
  USING (bucket_id = 'loan-documents' AND public.has_role(auth.uid(), 'admin'));
