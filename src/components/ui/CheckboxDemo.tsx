import React, { useState } from 'react';
import CustomCheckbox from './CustomCheckbox';

const CheckboxDemo: React.FC = () => {
  const [checkboxes, setCheckboxes] = useState({
    basic: false,
    withDescription: false,
    primary: false,
    success: false,
    warning: false,
    error: false,
    small: false,
    medium: false,
    large: false,
    disabled: false,
    required: false,
  });

  const handleChange = (key: string, checked: boolean) => {
    setCheckboxes(prev => ({ ...prev, [key]: checked }));
  };

  return (
    <div className="p-6 space-y-8 bg-real-background dark:bg-dark-real-background rounded-lg border border-foreground dark:border-dark-foreground">
      <h2 className="text-2xl font-bold text-text dark:text-dark-text mb-6">Custom Checkbox Demo</h2>
      
      {/* Basic Checkboxes */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text dark:text-dark-text">Basic Checkboxes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomCheckbox
            checked={checkboxes.basic}
            onChange={(checked) => handleChange('basic', checked)}
            label="Basic Checkbox"
          />
          
          <CustomCheckbox
            checked={checkboxes.withDescription}
            onChange={(checked) => handleChange('withDescription', checked)}
            label="Checkbox with Description"
            description="This is a helpful description for the checkbox option"
          />
        </div>
      </div>

      {/* Variants */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text dark:text-dark-text">Variants</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomCheckbox
            checked={checkboxes.primary}
            onChange={(checked) => handleChange('primary', checked)}
            label="Primary Variant"
            variant="primary"
          />
          
          <CustomCheckbox
            checked={checkboxes.success}
            onChange={(checked) => handleChange('success', checked)}
            label="Success Variant"
            variant="success"
          />
          
          <CustomCheckbox
            checked={checkboxes.warning}
            onChange={(checked) => handleChange('warning', checked)}
            label="Warning Variant"
            variant="warning"
          />
          
          <CustomCheckbox
            checked={checkboxes.error}
            onChange={(checked) => handleChange('error', checked)}
            label="Error Variant"
            variant="error"
          />
        </div>
      </div>

      {/* Sizes */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text dark:text-dark-text">Sizes</h3>
        <div className="flex items-center gap-6">
          <CustomCheckbox
            checked={checkboxes.small}
            onChange={(checked) => handleChange('small', checked)}
            label="Small"
            size="sm"
            variant="primary"
          />
          
          <CustomCheckbox
            checked={checkboxes.medium}
            onChange={(checked) => handleChange('medium', checked)}
            label="Medium"
            size="md"
            variant="primary"
          />
          
          <CustomCheckbox
            checked={checkboxes.large}
            onChange={(checked) => handleChange('large', checked)}
            label="Large"
            size="lg"
            variant="primary"
          />
        </div>
      </div>

      {/* States */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-text dark:text-dark-text">States</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CustomCheckbox
            checked={checkboxes.disabled}
            onChange={(checked) => handleChange('disabled', checked)}
            label="Disabled Checkbox"
            disabled={true}
            variant="primary"
          />
          
          <CustomCheckbox
            checked={checkboxes.required}
            onChange={(checked) => handleChange('required', checked)}
            label="Required Checkbox"
            required={true}
            variant="primary"
          />
        </div>
      </div>

      {/* Current State Display */}
      <div className="mt-8 p-4 bg-background dark:bg-dark-background rounded-lg border border-foreground dark:border-dark-foreground">
        <h4 className="text-md font-semibold text-text dark:text-dark-text mb-2">Current State:</h4>
        <pre className="text-xs text-text-secondary dark:text-dark-text-secondary overflow-x-auto">
          {JSON.stringify(checkboxes, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default CheckboxDemo;
