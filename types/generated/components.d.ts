import type { Schema, Struct } from '@strapi/strapi';

export interface CommonCapabilitiesGrid extends Struct.ComponentSchema {
  collectionName: 'components_common_capabilities_grids';
  info: {
    description: 'Grid of capability cards';
    displayName: 'Capabilities Grid';
  };
  attributes: {
    capabilities: Schema.Attribute.Component<'common.value-prop', true>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    subheading: Schema.Attribute.Text;
  };
}

export interface CommonContactForm extends Struct.ComponentSchema {
  collectionName: 'components_common_contact_forms';
  info: {
    description: 'Contact form with contact information and message form';
    displayName: 'Contact Form';
  };
  attributes: {
    address: Schema.Attribute.Text & Schema.Attribute.Required;
    businessHours: Schema.Attribute.Text & Schema.Attribute.Required;
    email: Schema.Attribute.String & Schema.Attribute.Required;
    phone: Schema.Attribute.String & Schema.Attribute.Required;
    phoneDisplay: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CommonContentWithImage extends Struct.ComponentSchema {
  collectionName: 'components_common_content_with_images';
  info: {
    description: 'Text content with a side image';
    displayName: 'Content With Image';
  };
  attributes: {
    backgroundColor: Schema.Attribute.Enumeration<['white', 'gray', 'dark']> &
      Schema.Attribute.DefaultTo<'dark'>;
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    imagePosition: Schema.Attribute.Enumeration<['left', 'right']> &
      Schema.Attribute.DefaultTo<'right'>;
  };
}

export interface CommonCtaStrip extends Struct.ComponentSchema {
  collectionName: 'components_common_cta_strips';
  info: {
    displayName: 'CTA Strip';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    text: Schema.Attribute.String & Schema.Attribute.Required;
    tone: Schema.Attribute.Enumeration<['light', 'dark']> &
      Schema.Attribute.DefaultTo<'light'>;
  };
}

export interface CommonFeaturesSection extends Struct.ComponentSchema {
  collectionName: 'components_common_features_sections';
  info: {
    description: 'A section with heading, subheading, and feature cards';
    displayName: 'Features Section';
  };
  attributes: {
    backgroundColor: Schema.Attribute.Enumeration<['white', 'gray', 'dark']> &
      Schema.Attribute.DefaultTo<'white'>;
    columns: Schema.Attribute.Enumeration<['3', '4']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'3'>;
    contentAlignment: Schema.Attribute.Enumeration<['left', 'center']> &
      Schema.Attribute.DefaultTo<'center'>;
    features: Schema.Attribute.Component<'common.value-prop', true>;
    featureTitleSize: Schema.Attribute.Enumeration<['xl', '2xl', '3xl']> &
      Schema.Attribute.DefaultTo<'3xl'>;
    heading: Schema.Attribute.String;
    subheading: Schema.Attribute.Text;
  };
}

export interface CommonHero extends Struct.ComponentSchema {
  collectionName: 'components_common_heroes';
  info: {
    displayName: 'Hero';
  };
  attributes: {
    backgroundImage: Schema.Attribute.Media<'images'>;
    eyebrow: Schema.Attribute.String;
    layout: Schema.Attribute.Enumeration<['centered', 'sideImage']> &
      Schema.Attribute.DefaultTo<'centered'>;
    primaryCtaText: Schema.Attribute.String;
    primaryCtaUrl: Schema.Attribute.String;
    secondaryCtaText: Schema.Attribute.String;
    secondaryCtaUrl: Schema.Attribute.String;
    subtitle: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface CommonIndustriesGrid extends Struct.ComponentSchema {
  collectionName: 'components_common_industries_grids';
  info: {
    description: 'Grid of industry cards with icons';
    displayName: 'Industries Grid';
  };
  attributes: {
    buttonText: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    showAllIndustries: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    subheading: Schema.Attribute.Text;
  };
}

export interface CommonSeo extends Struct.ComponentSchema {
  collectionName: 'components_common_seos';
  info: {
    displayName: 'SEO';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    noindex: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
  };
}

export interface CommonTeamSection extends Struct.ComponentSchema {
  collectionName: 'components_common_team_sections';
  info: {
    description: 'Leadership team members grid';
    displayName: 'Team Section';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    showAllTeamMembers: Schema.Attribute.Boolean &
      Schema.Attribute.DefaultTo<true>;
    subheading: Schema.Attribute.Text;
  };
}

export interface CommonTextContent extends Struct.ComponentSchema {
  collectionName: 'components_common_text_contents';
  info: {
    description: 'Simple text section with heading, paragraph, and optional CTA';
    displayName: 'Text Content';
  };
  attributes: {
    backgroundColor: Schema.Attribute.Enumeration<['white', 'gray', 'dark']> &
      Schema.Attribute.DefaultTo<'white'>;
    buttonText: Schema.Attribute.String;
    buttonUrl: Schema.Attribute.String;
    content: Schema.Attribute.RichText;
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String;
  };
}

export interface CommonValueProp extends Struct.ComponentSchema {
  collectionName: 'components_common_value_props';
  info: {
    displayName: 'Value Prop';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.String;
    linkText: Schema.Attribute.String;
    linkUrl: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'common.capabilities-grid': CommonCapabilitiesGrid;
      'common.contact-form': CommonContactForm;
      'common.content-with-image': CommonContentWithImage;
      'common.cta-strip': CommonCtaStrip;
      'common.features-section': CommonFeaturesSection;
      'common.hero': CommonHero;
      'common.industries-grid': CommonIndustriesGrid;
      'common.seo': CommonSeo;
      'common.team-section': CommonTeamSection;
      'common.text-content': CommonTextContent;
      'common.value-prop': CommonValueProp;
    }
  }
}
