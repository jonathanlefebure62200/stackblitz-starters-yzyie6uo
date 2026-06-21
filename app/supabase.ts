import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tnunmddcdbrxfoubejht.supabase.co';
const supabaseKey = 'sb_publishable_kRS0Odci7fqcGxjiDNuljA_esfCAGYm';

export const supabase = createClient(supabaseUrl, supabaseKey);
