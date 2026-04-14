import { LightningElement } from "lwc";

export default class ToDoList extends LightningElement {
  taskName = "";
  taskDate = null;
  tasks = [];
  compliedTask = [];
  changeHandler(event) {
    if (event.target.name === "taskName") {
      this.taskName = event.target.value;
    } else if (event.target.name === "taskDate") {
      this.taskDate = event.target.value;
    }
  }
  addTask() {
    if (!this.taskDate) {
      this.taskDate = new Date().toISOString().split("T")[0];
    }
    if (this.validation()) {
      this.tasks.push({
        taskName: this.taskName,
        taskDate: this.taskDate
      });
      this.resetForm();
      let tasks12 = this.sortElemt(this.tasks);
      this.tasks = [...tasks12];
    }
  }

  resetForm() {
    this.taskName = "";
    this.taskDate = null;
  }
  validation() {
    const inputEl = this.template.querySelector(
      "lightning-input[name='taskName']"
    );

    let isValid = true;
    if (!this.taskName) {
      isValid = false;
    } else {
      const existingTask = this.tasks.find(
        (currentItem) =>
          currentItem.taskName === this.taskName &&
          currentItem.taskDate === this.taskDate
      );
      if (existingTask) {
        isValid = false;
        inputEl.setCustomValidity =
          "Task with the same name and date already exists.";
      }
    }
    if (isValid) {
      inputEl.setCustomValidity = "";
    }
    inputEl.reportValidity();
    return isValid;
  }
  sortElemt(inputArr) {
    let sortedarr = inputArr.sort((a, b) => {
      const dateA = new Date(a.taskDate);
      const dateB = new Date(b.taskDate);
      return dateA - dateB;
    });
    return sortedarr;
  }
}
