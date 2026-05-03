# Detailed Code Explanation

This document explains the technical implementation of the React Redux Product Filter App, breaking down how the Redux state is managed and how the components interact with it.

## 1. Redux Store Configuration (`src/store/index.js`)
The application uses Redux Toolkit to configure the global state store.
- `configureStore`: This function from Redux Toolkit wraps the core `createStore` logic, automatically setting up the Redux DevTools extension and essential middleware.
- The `reducer` object combines different slice reducers. Here, we add the `products` slice under the `products` key in the global state.

## 2. The Product Slice (`src/store/productSlice.js`)
This is the core of the application's business logic, utilizing `createSlice` to bundle state, actions, and reducers together.

### State Structure:
- `products`: An array of object literal containing all products. This serves as the single source of truth that is never mutated.
- `filteredProducts`: An array holding the products that currently match the user's filter criteria. The UI renders from this array.
- `filters`: An object tracking the currently selected `category` and `priceRange`.

### Reducers & Actions:
- `setFilter`: This reducer handles updating the selected filters and recalculating the `filteredProducts` array.
  - It receives `{ filterType, value }` in the payload and updates the `filters` state accordingly.
  - It then takes the base `products` array and applies sequential filtering: first for category, then for price range. The result is assigned to `filteredProducts`.
- `resetFilters`: Restores the `filters` object to its initial state ('All') and resets `filteredProducts` to display the entire `products` array.

## 3. The Components

### `main.jsx` and `App.jsx`
- `main.jsx` wraps the entire application within the Redux `<Provider>`, injecting the `store` so all descendant components can access the global state.
- `App.jsx` serves as the layout container, dividing the screen into a sidebar for the `FilterBar` and a main content area for the `ProductList`.

### `FilterBar.jsx`
This component handles user input for filtering.
- **Hooks used**: `useDispatch` to dispatch actions to the store, and `useSelector` to read the current filter state.
- **Interactions**: 
  - `onChange` events on the `<select>` elements dispatch the `setFilter` action with the respective filter type and the newly selected value.
  - The "Reset Filters" button dispatches the `resetFilters` action.
- Because it reads `filters` from the Redux store, the dropdowns always remain synchronized with the global state (controlled inputs).

### `ProductList.jsx`
This component handles data presentation.
- **Hooks used**: `useSelector` to extract only the `filteredProducts` array from the Redux state.
- **Rendering**: It maps over the `filteredProducts` array to render individual product cards.
- **Conditional Rendering**: If `filteredProducts` is empty (no products match the criteria), it renders a helpful "No products found" message instead of an empty grid.

## 4. Styling (`src/index.css`)
The application uses a lightweight CSS implementation with CSS Variables (`:root`) to manage a cohesive 3-color palette:
1. **Primary Color (`#4CAF50` - Green)**: Used for buttons, prices, and main headings.
2. **Background Color (`#F4F7F6` - Light Gray)**: Used for the main app background to provide contrast.
3. **Text/Accent Color (`#333333` - Dark Gray)**: Used for readability.

The layout utilizes CSS Flexbox for the high-level application structure and CSS Grid (`grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`) to create a responsive, fluid grid of product cards.
