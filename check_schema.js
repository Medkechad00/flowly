import { supabase } from './src/services/supabase.js';

async function checkSchema() {
    const { data, error } = await supabase
        .from('employees')
        .select('*')
        .limit(1);

    if (error) {
        console.error('Error:', error);
    } else {
        console.log('Employees table exists. First record/Columns:');
        if (data.length > 0) {
            console.log(Object.keys(data[0]));
        } else {
            console.log('No data, checking via an inserted dummy or just querying an invalid column.');
            const { error: err2 } = await supabase.from('employees').select('base_salary').limit(1);
            console.log('Does base_salary exist?', !err2);
        }
    }
}

checkSchema()
    .then(() => process.exit(0))
    .catch(console.error);
