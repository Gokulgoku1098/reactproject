import React from 'react'
import {
  AppBar, Toolbar, Typography, Button, Box,
  Card, CardContent, Stack
} from '@mui/material'
import { useNavigate } from 'react-router-dom'

export default function VisitedList({ travelList }) {
  const navigate = useNavigate()
  const visitedPlaces = travelList.filter((item) => item.notes === 'Visited')

  return (
    <Box
      sx={{
        flexGrow: 1,
        backgroundImage:
          'url("https://images.pexels.com/photos/1008155/pexels-photo-1008155.jpeg")',
        backgroundSize: 'cover',
        minHeight: '100vh',
        backgroundPosition: 'center',
      }}
    >
      <AppBar position="static" sx={{ bgcolor: "#1565c0" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🗺️ Visited Places
          </Typography>
          <Button color="inherit" onClick={() => navigate('/')}>Home</Button>
          <Button color="inherit" onClick={() => navigate('/travelbuc')}>Bucket List</Button>
          <Button color="inherit" onClick={() => navigate('/visited')}>Visited</Button>
        </Toolbar>
      </AppBar>

      <Stack spacing={2} sx={{ mt: 5, alignItems: 'center', pb: 5 }}>
        {visitedPlaces.length === 0 ? (
          <Typography variant="h6" color="white">
            No visited places yet.
          </Typography>
        ) : (
          visitedPlaces.map((item, index) => (
            <Card
              key={index}
              sx={{
                width: 320,
                bgcolor: '#e0ffe0',
                borderRadius: 3,
                border: '2px solid green',
                boxShadow: 3,
              }}
            >
              <CardContent>
                <Typography variant="h6">{item.place}</Typography>
                <Typography color="text.secondary">{item.date}</Typography>
                <Typography variant="body2">{item.notes}</Typography>
              </CardContent>
            </Card>
          ))
        )}
      </Stack>
    </Box>
  )
}
