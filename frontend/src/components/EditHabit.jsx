import { useState } from 'react'
import { Snackbar, Alert, Portal } from '@mui/material'

function EditHabit({ habit, onSave, onCancel, showNotes = false }) {
  // Stores the habit description for editing.
  const [description, setDescription] = useState(habit.description)
  // Stores the habit notes or an empty string if there are no notes.
  const [notes, setNotes] = useState(habit.notes || '')
  // Stores the notification state.
  const [alertOpen, setAlertOpen] = useState(false)
  
  // Checks if the habit description or notes have changed.
  const hasChanges = description.trim() !== habit.description.trim() || (showNotes && notes.trim() !== (habit.notes || '').trim())

  // Gets the authentication token from localStorage.
  const token = localStorage.getItem('token')

  // Saves the edited habit.
  async function editHabit() {
    const updatedData = {}
    // Prevents changing the description of a completed habit.
    if (!habit.completed) {
      updatedData.description = description
    }
    // Adds notes when saving changes on the Habit Detail page.
    if (showNotes) {
      updatedData.notes = notes
    }

    try {
      // Checks for duplicates when the description has changed.
      if (!habit.completed && description.trim() !== habit.description.trim()) {
        // Sends a request to get the habit list.
        const habitsResponse = await fetch('/habits', {
          headers: {
            // Sends the authentication token for user verification.
            Authorization: `Bearer ${token}`,
          },
        })
        const habits = await habitsResponse.json()

        // Checks if the request failed and logs the error message.
        if (!habitsResponse.ok) {
          console.error(habits.message)
          return
        }

        // Prevents saving a duplicate habit.
        if (habits.some((item) => item.id !== habit.id && item.description.trim().toLowerCase() === description.trim().toLowerCase())) {
          setAlertOpen(true)
          return
        }
      }
      // Sends a request to the backend to update the habit.
      const response = await fetch(`/habits/${habit.id}`, {
        method: 'PATCH',
        headers: {
          // Specifies that the data is in JSON format.
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        // Sends the updated habit data in JSON format.
        body: JSON.stringify(updatedData),
      })
      const data = await response.json()
      
      if (!response.ok) {
        console.error(data.message)
        return
      }

      // Sends the updated habit back to the page.
      onSave(data.habit)
    } catch (error) {
      console.error('Error editing habit:', error)
    }
  }

  return (
    <div className='edit-habit'>
      {showNotes && <div className='edit-habit-decoration'>༺ ✧ ༻</div>}
      {/* Input field for editing the habit description. */}
      {showNotes && <label htmlFor='habit-description'>Description</label>}
      <input
        id='habit-description'
        type='text'
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        disabled={habit.completed && showNotes}
      />
      {/* Shows the notes field when editing on the details page. */}
      {showNotes && (
        <>
          <label htmlFor='habit-notes'>Notes</label>
          <textarea
            id='habit-notes'
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder='Add notes...'
          />
        </>
      )}
      {/* Save and cancel buttons. */}
      <div className='edit-habit-actions'>
        <button onClick={editHabit} disabled={!hasChanges || !description.trim()}>
          Save
        </button>
        <button onClick={onCancel}>Cancel</button>
      </div>
      
      {/* Displays a notification when a duplicate habit is found. */}
      <Portal>
        <Snackbar
          open={alertOpen}
          autoHideDuration={3000} // Automatically hides the notification after 3 seconds.
          onClose={() => setAlertOpen(false)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert
            onClose={() => setAlertOpen(false)}
            severity='warning'
            sx={{
              backgroundColor: '#c4545f',
              color: 'white',
              borderRadius: '8px',
              boxShadow: 3,
              '& .MuiAlert-icon': {
                color: 'white',
              },
            }}
          >
            This habit already exists
          </Alert>
        </Snackbar>
      </Portal>
    </div>
  )
}

export default EditHabit
