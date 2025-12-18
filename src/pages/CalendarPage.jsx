import { Container, Title, Text, Paper } from '@mantine/core'
import './CalendarPage.css'

function CalendarPage () {
return (
    <Container size="xl" py="xl">
        <Title order={2} ta="center" mb="md">Calendar & Deadlines</Title>
        <Text ta="center" c="dimmed" mb="xl">
            Your Canvas assignments automatically sync to this calendar. Never miss a deadline!
        </Text>

        <Paper shadow="sm" p="md" radius="md" withBorder>
            <div className="calendar-container">
                <iframe
                    src="https://calendar.google.com/calendar/embed?height=600&wkst=1&ctz=America%2FDenver&showPrint=0&src=dHlsZXIubHluY2hAamFqYWdzLmNvbQ&src=ZW4udXNhI2hvbGlkYXlAZ3JvdXAudi5jYWxlbmRhci5nb29nbGUuY29t&src=NWRnZjVrM2ZzamJkOGRvZnY0bWYxYW85Mzh1YzZ2ZWVAaW1wb3J0LmNhbGVuZGFyLmdvb2dsZS5jb20&color=%23039be5&color=%230b8043&color=%23c0ca33"
                    className="google-calendar"
                    frameBorder="0"
                    scrolling="no"
                ></iframe>
            </div>
        </Paper>

        <Text size='sm' c="dimmed" ta="center" mt="md" className="mobile-tip">
            <strong>Mobile Tip:</strong> For a better experience on small screens,{' '}
            <a href="https://calendar.google.com/calendar/embed?src=5dgf5k3fsjbd8dofv4mf1ao938uc6vee%40import.calendar.google.com" target="_blank" rel="noopener noreferrer">
                open calendar in new tab
            </a>
        </Text>
    </Container>
)
}

export default CalendarPage