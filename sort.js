class Sortable {
  constructor(listId) {
    this.list = document.getElementById(listId);
    this.items = Array.from(this.list.children);
    this.init();
  }
  init() {
    this.items.forEach(item => {
      item.draggable = true;
      item.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', item.dataset.id));
      item.addEventListener('dragover', e => e.preventDefault());
      item.addEventListener('drop', e => {
        e.preventDefault();
        const id = e.dataTransfer.getData('text/plain');
        const dragged = this.list.querySelector(`[data-id="${id}"]`);
        this.list.insertBefore(dragged, item);
      });
    });
  }
  sort(compareFn) {
    this.items.sort(compareFn);
    this.items.forEach(item => this.list.appendChild(item));
  }
}
export default Sortable;
