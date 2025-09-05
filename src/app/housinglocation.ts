// Interfaces in Angular are custom data types that help define the structure of objects, ensuring that the data passed between components is correctly formatted
export interface HousingLocationInfo {
  id: number;
  name: string;
  city: string;
  state: string;
  photo: string;
  availableUnits: number;
  wifi: boolean;
  laundry: boolean;
}