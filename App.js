import React, { Component } from 'react';
import './App.css';

import Controls from './components/Controls';
import Board from './components/Board';


class App extends Component {
  constructor(props) {
    super(props);
    this.stagesNames = ['Backlog', 'To Do', 'Ongoing', 'Done'];
    this.state = {
      stages: [
        ['task 0', 'task 1', 'task 2', 'task 3'],
        ['task 4', 'task 5', 'task 6'],
        ['task 7', 'task 8'],
        ['task 9']
      ],
      selectedTask: null, // { name: string, stage: number }
      newTaskName: ''
    };
  }

  handleSelectTask = (name, stage) => {
    this.setState({ selectedTask: { name, stage } });
  };

  handleInputChange = (e) => {
    this.setState({ newTaskName: e.target.value });
  };

  handleCreateTask = () => {
    const { newTaskName, stages } = this.state;
    if (!newTaskName.trim()) return;
    const newStages = [...stages];
    newStages[0] = [...newStages[0], newTaskName];
    this.setState({
      stages: newStages,
      newTaskName: ''
    });
  };

  handleMoveTask = (direction) => {
    const { selectedTask, stages } = this.state;
    if (!selectedTask) return;
    const { name, stage } = selectedTask;
    const newStages = stages.map(arr => [...arr]);
    // Remove from current stage
    newStages[stage] = newStages[stage].filter(t => t !== name);
    // Add to new stage
    const newStage = direction === 'forward' ? stage + 1 : stage - 1;
    newStages[newStage] = [...newStages[newStage], name];
    this.setState({
      stages: newStages,
      selectedTask: { name, stage: newStage }
    });
  };

  handleDeleteTask = () => {
    const { selectedTask, stages } = this.state;
    if (!selectedTask) return;
    const { name, stage } = selectedTask;
    const newStages = stages.map(arr => arr.filter(t => t !== name));
    this.setState({
      stages: newStages,
      selectedTask: null
    });
  };

  render() {
    const { stages, selectedTask, newTaskName } = this.state;
    return (
      <div className="App">
        <Controls
          newTaskName={newTaskName}
          onInputChange={this.handleInputChange}
          onCreateTask={this.handleCreateTask}
          selectedTask={selectedTask}
          onMoveBack={() => this.handleMoveTask('back')}
          onMoveForward={() => this.handleMoveTask('forward')}
          onDelete={this.handleDeleteTask}
          stagesNames={this.stagesNames}
        />
        <Board
          stagesNames={this.stagesNames}
          stagesTasks={stages}
          selectedTask={selectedTask}
          onSelectTask={this.handleSelectTask}
        />
      </div>
    );
  }
}

export default App;
