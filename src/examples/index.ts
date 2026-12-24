import examples from '../../config/examples.json';

/** Opt-in legacy fixture for existing consumers; the current INPUT owns new-video content. */
export const bookingExample=Object.freeze({
  entity:examples.hotelRoom.entity,
  roomNumber:examples.hotelRoom.number,
  displayLabel:`Room ${examples.hotelRoom.number}`,
  spokenLabel:`Room ${examples.hotelRoom.spokenNumber}`,
});
