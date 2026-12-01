// n8n Code node: "Build task list"
// Mode: Run Once for All Items · Language: JavaScript
// Input: rows from the Task Templates tab
// Output: one item per task for this hire, ready to append to Onboarding Tasks

// The new hire (one per execution)
const hire = $('Clean up data').first().json;
const start = DateTime.fromISO(hire.startDate);

// Resolve an owner role to a person where known
function ownerName(role) {
  if (role === 'Manager') return hire.managerName;
  if (role === 'Buddy') return hire.buddy;
  return role; // People, IT, Office stay as team names
}

return $input.all()
  .filter(t => t.json['Applies to'] === 'All' || t.json['Applies to'] === hire.office)
  .map(t => ({
    json: {
      'Hire name': hire.fullName,
      'Task': t.json['Task'],
      'Owner': ownerName(t.json['Owner role']),
      'Due date': start.plus({ days: Number(t.json['Days from start']) }).toISODate(),
      'Status': 'To do',
      'Created at': DateTime.now().toFormat('yyyy-MM-dd HH:mm'),
    },
  }));
