// App.js
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, TextField, Card, CardContent } from '@mui/material';

function App() {
  return (
    <div>
      {/* ================= Experiment 4 ================= */}
      {/* Responsive Navigation Bar Using Bootstrap */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <span className="navbar-brand mb-0 h1">UI Component Library Lab</span>
      </nav>

      <div className="container">

        {/* ================= Experiment 1 ================= */}
        {/* Designing UI Using Bootstrap Components */}
        <section className="mb-5">
          <h3 className="text-center mb-3">
            Experiment 1: Bootstrap Form UI
          </h3>
          <div className="card p-3">
            <input
              className="form-control"
              placeholder="Enter name"
            />
            <button className="btn btn-primary mt-3">
              Submit
            </button>
          </div>
        </section>

        {/* ================= Experiment 2 ================= */}
        {/* Card-Based Layout Using Bootstrap */}
        <section className="mb-5">
          <h3 className="text-center mb-3">
            Experiment 2: Bootstrap Card Layout
          </h3>
          <div className="row">
            <div className="col-md-4">
              <div className="card p-3 text-center">Card 1</div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 text-center">Card 2</div>
            </div>
            <div className="col-md-4">
              <div className="card p-3 text-center">Card 3</div>
            </div>
          </div>
        </section>

        {/* ================= Experiment 3 ================= */}
        {/* UI Design Using Material UI Components */}
        <section className="mb-5">
          <h3 className="text-center mb-3">
            Experiment 3: Material UI Form
          </h3>
          <Card style={{ width: 350, margin: '0 auto' }}>
            <CardContent>
              <TextField
                label="Name"
                fullWidth
                margin="normal"
              />
              <Button
                variant="contained"
                fullWidth
              >
                Submit
              </Button>
            </CardContent>
          </Card>
        </section>

      </div>
    </div>
  );
}

export default App;
