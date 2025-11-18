# Common UI Components

This directory contains reusable and generic UI components designed to maintain consistency and accelerate development across the Isopod Index application. Each component is built with accessibility and responsiveness in mind.

## Components

### `Input.tsx`

A generic input field component with integrated labeling and error display.

#### Props

*   `label`: `string` - The label for the input field.
*   `id`: `string` - The unique ID for the input and its label.
*   `error`: `string` (optional) - An error message to display below the input.
*   `...props`: Standard HTML `input` attributes.

#### Usage Example

```tsx
import React, { useState } from 'react';
import Input from './Input';

const MyForm = () => {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
    if (e.target.value.length < 3) {
      setNameError('Name must be at least 3 characters.');
    } else {
      setNameError('');
    }
  };

  return (
    <Input
      id="name"
      label="Your Name"
      type="text"
      value={name}
      onChange={handleChange}
      error={nameError}
      placeholder="Enter your name"
      required
    />
  );
};
```

### `Textarea.tsx`

A generic textarea component for multi-line text input, with integrated labeling and error display.

#### Props

*   `label`: `string` - The label for the textarea.
*   `id`: `string` - The unique ID for the textarea and its label.
*   `error`: `string` (optional) - An error message to display below the textarea.
*   `...props`: Standard HTML `textarea` attributes.

#### Usage Example

```tsx
import React, { useState } from 'react';
import Textarea from './Textarea';

const MyForm = () => {
  const [description, setDescription] = useState('');

  return (
    <Textarea
      id="description"
      label="Description"
      value={description}
      onChange={(e) => setDescription(e.target.value)}
      rows={5}
      placeholder="Provide a detailed description"
    />
  );
};
```

### `Select.tsx`

A generic select dropdown component with integrated labeling, error display, and options handling.

#### Props

*   `label`: `string` - The label for the select field.
*   `id`: `string` - The unique ID for the select and its label.
*   `options`: `{ value: string; label: string; }[]` - An array of options for the dropdown.
*   `error`: `string` (optional) - An error message to display below the select.
*   `...props`: Standard HTML `select` attributes.

#### Usage Example

```tsx
import React, { useState } from 'react';
import Select from './Select';

const MyForm = () => {
  const [difficulty, setDifficulty] = useState('');
  const difficultyOptions = [
    { value: '', label: 'Select Difficulty' },
    { value: 'easy', label: 'Easy' },
    { value: 'medium', label: 'Medium' },
    { value: 'hard', label: 'Hard' },
  ];

  return (
    <Select
      id="difficulty"
      label="Care Difficulty"
      options={difficultyOptions}
      value={difficulty}
      onChange={(e) => setDifficulty(e.target.value)}
      required
    />
  );
};
```

### `Button.tsx`

A versatile button component with different styling variants.

#### Props

*   `children`: `React.ReactNode` - The content to display inside the button.
*   `variant`: `'primary' | 'secondary' | 'danger'` (optional, default: `'primary'`) - Defines the button's visual style.
*   `...props`: Standard HTML `button` attributes.

#### Usage Example

```tsx
import React from 'react';
import Button from './Button';

const MyActions = () => {
  const handleClick = () => alert('Button clicked!');

  return (
    <>
      <Button onClick={handleClick}>Primary Action</Button>
      <Button variant="secondary" onClick={handleClick}>Secondary Action</Button>
      <Button variant="danger" onClick={handleClick}>Delete Item</Button>
    </>
  );
};
```

### `Modal.tsx`

A customizable modal dialog component with built-in accessibility features (focus management, keyboard navigation).

#### Props

*   `isOpen`: `boolean` - Controls the visibility of the modal.
*   `onClose`: `() => void` - Function to call when the modal should be closed (e.g., by clicking overlay or Escape key).
*   `title`: `string` - The title displayed at the top of the modal.
*   `children`: `React.ReactNode` - The content to display inside the modal body.

#### Usage Example

```tsx
import React, { useState } from 'react';
import Modal from './Modal';
import Button from './Button';

const MyPage = () => {
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsInfoModalOpen(true)}>Open Info</Button>
      <Modal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title="Important Information"
      >
        <p>This is some important information displayed in a modal.</p>
        <Button onClick={() => setIsInfoModalOpen(false)}>Close</Button>
      </Modal>
    </>
  );
};
```

### `Tooltip.tsx`

A component to display contextual information on hover or focus.

#### Props

*   `content`: `React.ReactNode` - The content to display inside the tooltip.
*   `children`: `React.ReactElement` - The element that triggers the tooltip (e.g., a button, an icon).

#### Usage Example

```tsx
import React from 'react';
import Tooltip from './Tooltip';
import Button from './Button';

const MyComponent = () => {
  return (
    <Tooltip content="This is a helpful tip!">
      <Button>Hover Me</Button>
    </Tooltip>
  );
};
```

### `LoadingSpinner.tsx`

A visual indicator to show that content is being loaded.

#### Usage Example

```tsx
import React, { useState, useEffect } from 'react';
import LoadingSpinner from './LoadingSpinner';

const MyComponent = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <p>Content loaded!</p>
      )}
    </div>
  );
};
```

### `ScrollToTopButton.tsx`

A button that appears when the user scrolls down and, when clicked, scrolls the page smoothly to the top.

#### Usage Example

```tsx
import React from 'react';
import ScrollToTopButton from './ScrollToTopButton';

const MyPage = () => {
  return (
    <div style={{ height: '2000px' }}> {/* Simulate a long page */}
      <p>Scroll down to see the button.</p>
      <ScrollToTopButton />
    </div>
  );
};
```

### `ErrorBoundary.tsx`

A component that catches JavaScript errors anywhere in its child component tree, logs those errors, and displays a fallback UI instead of crashing the entire application.

#### Props

*   `children`: `React.ReactNode` - The child components that the ErrorBoundary will protect.

#### Usage Example

```tsx
import React from 'react';
import ErrorBoundary from './ErrorBoundary';

const ProblematicComponent = () => {
  // Simulate an error
  throw new Error('I crashed!');
  return <p>This will not be rendered.</p>;
};

const MyPage = () => {
  return (
    <ErrorBoundary>
      <ProblematicComponent />
    </ErrorBoundary>
  );
};
```
