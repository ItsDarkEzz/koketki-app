# Top Active Members API Integration Design

## Overview
This design outlines the implementation for fetching and displaying the "Top Active Members" (Топ Активных Кокеток) from the external API (`api.thecortes.ru`) instead of using hardcoded mock data.

## Objectives
- Integrate `https://api.thecortes.ru/v1/chats/getTopChat?chat_id=-1003370618447&k=5` into the `Members` component.
- Map the API's `messages_count` field to the existing `karma ✨` UI element.
- Implement "Fetch on Expand" loading behavior to optimize initial page load.

## Component Changes (`src/components/Members.jsx`)

### 1. State Management (Local State)
- `membersData` (array, default `[]`): Stores the formatted data from the API.
- `isLoading` (boolean, default `false`): Tracks the fetching status.
- `error` (string | null, default `null`): Stores any error messages encountered during the fetch.

### 2. Fetch Logic
- Triggered when the user clicks the "Топ Активных Кокеток" header (`h2`) and expands the section (`isOpen === true`).
- If `membersData` is empty (length === 0) and not currently loading, initiate the API request.
- The request uses standard `fetch()`. No authorization headers are needed as the API endpoint is open.

### 3. Data Mapping
The API response has the format:
```json
{
  "top_members": [
    { "name": "Name", "messages_count": 1153 }
  ]
}
```
We will map this to match our component's expected structure:
- `name` -> `name`
- `messages_count` -> `karma` (displayed as `1,153 ✨`)
- `status` -> Hardcoded to "Участник" (or derived from index/rank if needed, since the API doesn't provide it).
- `id` -> Using array index as a fallback key if no unique ID is provided.

### 4. UI Rendering
- **Loading State:** When `isLoading` is true, display a loading indicator (e.g., "Загрузка топ-5...").
- **Error State:** When `error` is present, display an error message (e.g., "Ошибка загрузки данных.").
- **Success State:** Map over `membersData` and render the list items using the existing CSS modules (`styles.memberRow`, `styles.rankBadge`, etc.).
- The `mockData.js` import will be removed from this component.

## Dependencies
- Standard React hooks (`useState`, `useEffect` if needed for fetch isolation).
- No new external libraries required (sticking to native `fetch`).