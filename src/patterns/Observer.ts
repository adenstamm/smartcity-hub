
export type Observer<T> = (data: T) => void;

export class Subject<T> {
  private observers: Observer<T>[] = [];

  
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
