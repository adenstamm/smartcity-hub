// observer pattern
// the subject keeps track of who's listening
// when the data changes, they all get an update without a refresh
// the components don't need to know about each other

export type Observer<T> = (data: T) => void;

export class Subject<T> {
  private observers: Observer<T>[] = [];

  // gives useEffect a cleanup function to stop listening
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
