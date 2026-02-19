import { Card } from "react-bootstrap";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip
} from "chart.js";

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip
);

const data = {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"],
    datasets: [
        {
            data: [13,13,20,14,20,17,30,20,22,35,35,45],
            borderColor: "#2F6BFF",
            tension: 0.4,
            pointRadius: 0,
            borderWidth: 3
        }
    ]
};

const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false }
    },
    scales: {
        x: {
            grid: { display: false },
            ticks: { color: "#999", font: { size: 11 } }
        },
        y: {
            min: 0,
            max: 50,
            ticks: {
                stepSize: 10,
                callback: (v) => `$${v}K`,
                color: "#999",
                font: { size: 11 }
            },
            grid: { color: "#eee" }
        }
    }
};

export default function Chart() {
    return (
        <Card
            style={{
                borderRadius: "12px",
                border: "none",
                height: "100%"
            }}
        >
            <Card.Body>
                <p className="card-info mb-2">Daromadlar</p>

                <div style={{ height: "220px" }}>
                    <Line data={data} options={options} />
                </div>
            </Card.Body>
        </Card>
    );
}