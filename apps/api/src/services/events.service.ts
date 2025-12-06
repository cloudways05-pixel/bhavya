import { Injectable } from "@nestjs/common";
import { EVENTS, EventRecord } from "../data/db";

@Injectable()
export class EventsService {
  emit(type: string, meta?: Record<string, any>) {
    const record: EventRecord = { type, meta, ts: Date.now() };
    EVENTS.push(record);
  }
}

