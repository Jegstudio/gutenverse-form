import { __ } from '@wordpress/i18n';
import { getBlockType, registerBlockType } from '@wordpress/blocks';
import { isBlockActive } from 'gutenverse-core/helper';
import { getBlockRegistrationSettings, updateBlockList } from 'gutenverse-core/editor-helper';
import { addFilter } from '@wordpress/hooks';
import { IconFormCalculationSVG, IconFormImageRadioSVG, IconFormMobileSVG, IconFormPaymentSVG, IconFormStepperNavigationButtonSVG, IconFormStepperSVG, IconMultiGroupSelectSVG } from '../assets/icon';
import { plainGeneratorFormFunction } from './styling/generate-css';

addFilter(
    'gutenverse.blocklist.locked',
    'gutenverse/blocklist/locked',
    (list) => {

        return [
            {
                name: 'gutenverse/form-input-calculation',
                title: __('Calculation Input', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconFormCalculationSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/form-input-image-radio',
                title: __('Image Radio', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconFormImageRadioSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/form-input-payment',
                title: __('Payment', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconFormPaymentSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/form-stepper-navigation',
                title: __('Stepper Navigation Button', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconFormStepperNavigationButtonSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/form-stepper',
                title: __('Form Stepper', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconFormStepperSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal'],
                min_tier: 'professional'
            },
            {
                name: 'gutenverse/form-input-multi-group-select',
                title: __('Multi Group Select', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconMultiGroupSelectSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal', 'basic'],
                min_tier: 'basic'
            },
            {
                name: 'gutenverse/form-input-mobile',
                title: __('Mobile Input', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconFormMobileSVG />,
                pro: true,
                locked: true,
                tier: ['professional', 'personal', 'basic'],
                min_tier: 'basic'
            },
            {
                name: 'gutenverse/form-input-file',
                title: __('File Input', 'gutenverse-form'),
                category: 'gutenverse-form',
                icon: <IconFormMobileSVG />,
                pro: true,
                locked: true,
                tier: ['basic'],
                min_tier: 'basic'
            },
            ...list,
        ];
    }
);

addFilter(
    'gutenverse-css-generator-plain-function',
    'gutenverse/css/generator/plain/function',
    (value, props) => plainGeneratorFormFunction(value, props)
);

const registerBlocks = () => {
    const r = require.context('./blocks', true, /index\.js$/);
    r.keys().forEach(key => {
        const { settings, metadata, name } = r(key);

        name && updateBlockList({ name, settings, metadata });

        if (window?.GutenverseConfig && name && !getBlockType(name) && isBlockActive(name)) {
            registerBlockType(name, getBlockRegistrationSettings?.(name, settings, metadata) ?? {
                ...settings,
                ...metadata
            });
        }
    });
};

(() => {
    registerBlocks();
})();
