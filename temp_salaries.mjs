import { createClient } from '@supabase/supabase-js';


const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpoeW5tbHhpaWtucnNkdWV2bGlpIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MTc2NzM3OSwiZXhwIjoyMDg3MzQzMzc5fQ.0AynP6jIXQb6Fd18CSXiVkud4NwEhFoWSmFbUKwlzTw';

if (!supabaseUrl || !supabaseKey) {
    console.error('Missing Supabase credentials');
    process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seedSalaries() {
    console.log('Fetching all active employees...');
    const { data: employees, error: fetchError } = await supabase
        .from('employees')
        .select('id, user_id, entreprise_id, position, salary_base');

    if (fetchError) {
        console.error('Error fetching employees:', fetchError);
        return;
    }

    console.log(`Found ${employees.length} employees. Updating salaries...`);

    for (const emp of employees) {
        // give a random salary between 4000 and 15000 if it's currently 0 or null
        const newSalary = emp.salary_base > 0 ? emp.salary_base : Math.floor(Math.random() * 11000) + 4000;

        await supabase
            .from('employees')
            .update({ salary_base: newSalary })
            .eq('id', emp.id);

        console.log(`Updated employee ${emp.id} with base salary ${newSalary} MAD`);
    }

    // Check if payrolls exist and maybe delete them so the user can test the 'Generate Payroll' button
    const { data: payrolls, error: payrollError } = await supabase
        .from('payrolls')
        .select('id');

    if (payrollError) {
        console.error('Error fetching payrolls:', payrollError);
    } else if (payrolls.length > 0) {
        console.log(`Deleting ${payrolls.length} existing payrolls so you can test the Generate feature from scratch...`);

        for (let i = 0; i < payrolls.length; i += 100) {
            const chunk = payrolls.slice(i, i + 100).map(p => p.id);
            await supabase.from('payrolls').delete().in('id', chunk);
        }
        console.log('Deleted existing payrolls.');
    }

    console.log('✅ Done! All employees now have a base salary, and previous payrolls are cleared for testing.');
}

seedSalaries();
