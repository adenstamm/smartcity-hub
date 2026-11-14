// Observer pattern.
// A Subject keeps a list of observers and notifies all of them when its data changes,
// so every component showing that data updates at the same time, with no page refresh
// and without the components needing to know about each other.

export type Observer<T> = (data: T) => void;

export class Subject<T> {
  private observers: Observer<T>[] = [];

  // Returns an unsubscribe function, which React's useEffect can use as its cleanup.
  subscribe(observer: Observer<T>): () => void {
    this.observers.push(observer);
    return () => this.unsubscribe(observer);
  }

  unsubscribe(observer: Observer<T>) {
    this.observers = this.observers.filter((o) => o !== observer);
  }

  protected notify(data: T) {
    this.observers.forEach((observer) => observer(data));
  }
}
