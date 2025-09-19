import { Button } from "@mui/material"
import "./App.css"

function App() {
  return (
    <>
      <div>
        <h1>Judger</h1>
        <div className="button-group">
          <Button variant="contained" color="primary">
            Judge me
          </Button>
          <Button variant="outlined" color="primary">
            Judge me next
          </Button>
        </div>
      </div>
    </>
  )
}

export default App
