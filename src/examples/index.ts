import examples from '../../config/examples.json';

/** Editorial defaults for fictional booking examples, never a rewrite of real data. */
export const bookingExample=Object.freeze({
  entity:examples.hotelRoom.entity,
  roomNumber:examples.hotelRoom.number,
  displayLabel:`Room ${examples.hotelRoom.number}`,
  spokenLabel:`Room ${examples.hotelRoom.spokenNumber}`,
});
