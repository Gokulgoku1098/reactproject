import React, { useState } from 'react'
import {
  AppBar, Toolbar, Typography, Button, Box,
  TextField, Card, CardContent, Stack,
  FormControl, InputLabel, Select, MenuItem, Dialog, DialogActions, DialogContent, DialogTitle
} from '@mui/material'
import { useNavigate } from 'react-router-dom'

export default function Travelbuc({ travelList, setTravelList }) {
  const [place, setPlace] = useState('')
  const [date, setDate] = useState('')
  const [notes, setNotes] = useState('Planned')
  const [editIndex, setEditIndex] = useState(null)
  const [open, setOpen] = useState(false)

  const navigate = useNavigate()

  const handleAdd = () => {
    if (!place.trim()) return

    if (editIndex !== null) {
      const updatedList = [...travelList]
      updatedList[editIndex] = { place, date, notes }
      setTravelList(updatedList)
      setEditIndex(null)
    } else {
      setTravelList([...travelList, { place, date, notes }])
    }

    setPlace('')
    setDate('')
    setNotes('Planned')
  }

  const handleDelete = (index) => {
    const updatedList = travelList.filter((_, i) => i !== index)
    setTravelList(updatedList)
  }

  const handleEdit = (index) => {
    const item = travelList[index]
    setPlace(item.place)
    setDate(item.date)
    setNotes(item.notes)
    setEditIndex(index)
    setOpen(true)
  }

  return (
    <Box
      sx={{
        flexGrow: 1,
        backgroundImage: `url("https://images.pexels.com/photos/3408353/pexels-photo-3408353.jpeg")`,
        backgroundSize: 'cover',
        minHeight: '100vh',
        backgroundPosition: 'center',
      }}
    >
      {/* Navbar */}
      <AppBar position="static" sx={{ bgcolor: "#1565c0" }}>
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            🌍 Travel Bucket List
          </Typography>
          <Button color="inherit" onClick={() => navigate('/')}>Home</Button>
          <Button color="inherit" onClick={() => navigate('/travelbuc')}>Bucket List</Button>
          <Button color="inherit" onClick={() => navigate('/visited')}>Visited</Button>
        </Toolbar>
      </AppBar>

      {/* Input Section */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          mt: 5,
          mb: 4,
        }}
      >
        <Typography variant="h4" color="white" sx={{ mb: 2, textShadow: '1px 1px 2px black' }}>
          Add Your Travel Plans
        </Typography>

        <Stack spacing={2} sx={{ width: 300 }}>
          <TextField
            label="Place"
            variant="outlined"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
          />
          <TextField
            label="Date"
            type="date"
            InputLabelProps={{ shrink: true }}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={notes}
              label="Status"
              onChange={(e) => setNotes(e.target.value)}
            >
              <MenuItem value="Planned">Planned</MenuItem>
              <MenuItem value="Visited">Visited</MenuItem>
            </Select>
          </FormControl>

          <Button variant="contained" onClick={handleAdd}>
            {editIndex !== null ? 'Update' : 'Add'}
          </Button>
        </Stack>
      </Box>

      {/* Cards Section */}
      <Stack spacing={2} sx={{ alignItems: 'center', pb: 5 }}>
        {travelList.length === 0 ? (
          <Typography variant="h6" color="white">No places added yet.</Typography>
        ) : (
          travelList
            .filter((item) => item.notes === 'Planned')
            .map((item, index) => (
              <Card
                key={index}
                sx={{
                  width: 320,
                  bgcolor: '#e3f2fd',
                  borderRadius: 3,
                  boxShadow: 5,
                  border: '2px solid #1565c0',
                  position: 'relative'
                }}
              >
                <CardContent>
                  <Typography variant="h6">{item.place}</Typography>
                  <Typography color="text.secondary">{item.date}</Typography>
                  <Typography variant="body2">{item.notes}</Typography>

                  {/* Edit & Delete Buttons */}
                  <Box sx={{ mt: 1, display: 'flex', justifyContent: 'space-between' }}>
                    <Button size="small" variant="outlined" onClick={() => handleEdit(index)}>Edit</Button>
                    <Button size="small" color="error" variant="outlined" onClick={() => handleDelete(index)}>Delete</Button>
                  </Box>
                </CardContent>
              </Card>
            ))
        )}
      </Stack>
    </Box>
  )
}
