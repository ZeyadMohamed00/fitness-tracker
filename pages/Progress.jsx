import PageHeader from "../components/PageHeader";
import ProgressChart from "../components/ProgressChart";
import StatCard from "../components/StatCard";
import { weightChartData, workoutVolumeData } from "../data/mockData";
import { useFitnessStats } from "../hooks/useFitnessStats";
import "../styles/pages/progress.scss";

function Progress() {
  const { progressStats } = useFitnessStats();

  return (
    <div className="page">
      <PageHeader
        title="Progress"
        subtitle="Track your body metrics and workout consistency over time."
      />

      <div className="grid grid--4 progress__stats">
        {progressStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="progress__charts">
        <ProgressChart
          title="Weight Trend"
          subtitle="Last 6 months"
          type="line"
          labels={weightChartData.labels}
          values={weightChartData.values}
          unit="kg"
        />
        <ProgressChart
          title="Weekly Workout Volume"
          subtitle="Minutes per day"
          type="bar"
          labels={workoutVolumeData.labels}
          values={workoutVolumeData.values}
          unit="minutes"
        />
      </div>
    </div>
  );
}

export default Progress;
