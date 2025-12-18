import { Paper, Text } from '@mantine/core'


function WeekDay() {
 const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']


 const today = new Date()


 const dayNumber = today.getDay()


 const dayName = days[dayNumber]


 return (
   <Paper className="weekday" shadow="sm" p="lg" radius="md" withBorder style={{ textAlign: 'center', marginBottom: '2rem' }}>
     <Text size="sm" c="dimmed" mb={4}>Today is</Text>
     <Text size="xl" fw={700} c="blue">{dayName}</Text>
   </Paper>
 )
}


export default WeekDay