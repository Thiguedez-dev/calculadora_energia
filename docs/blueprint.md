# **App Name**: ContaFlex

## Core Features:

- Appliance Input: Allow users to input the power (watts), daily usage hours, and monthly usage days for each appliance.
- Room-Based Organization: Structure the input fields by room (e.g., Bedroom 1, Living Room) for organized entry. The app can also list all appliances irrespective of location.
- Dynamic Room and Appliance Addition: Users should be able to add new rooms and appliances dynamically, each with its own set of input fields.
- Calculate Button: The app should have a prominent 'Calculate' button that triggers the energy consumption calculation.
- Estimated Cost Output: After hitting the 'Calculate' button, the app displays total kWh consumption and total estimated cost with the configured taxes and fees.
- AI Assisted Consumption Lookup: Allow the LLM tool to help the user by looking up common power consumption values for appliances (like refrigerators) if the user has forgotten or is unsure of their devices' power consumption rating.
- Adjustable Utility Settings: Allow configuration of the default kWh tariff (starting at R$0.45379), taxes (defaulting to 14%), and fixed monthly fees (starting at R$15.50) that applies to the cost of electricity

## Style Guidelines:

- Primary color: Blue (#42A5F5) to suggest electricity and calm.
- Background color: Light gray (#F5F5F5) for a clean and neutral backdrop.
- Accent color: Orange (#FFB74D) to draw attention to CTAs.
- Body and headline font: 'PT Sans', a humanist sans-serif, for a friendly, readable aesthetic.
- Use clear, minimalist icons for different appliance types and rooms.
- Implement a fluid, intuitive layout with clear section divisions for each room and appliance. Settings and tariffs should be accessible via a side menu.
- Employ subtle animations on the 'Calculate' button and result displays to confirm the action without being distracting.