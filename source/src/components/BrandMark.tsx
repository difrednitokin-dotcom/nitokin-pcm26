import React from 'react';
import { BRAND_LOGO_URL } from '../data/projects';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'h-6 w-6',
  md: 'h-7 w-7',
  lg: 'h-9 w-9',
};

export class BrandMark extends React.Component<BrandMarkProps,{failed:boolean}> {
  state={failed:false};
  render(){const {size='md',className=''}=this.props;const {failed}=this.state;

  if (failed) {
    return (
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={`${SIZE_CLASSES[size]} shrink-0 ${className}`}
      >
        <polygon points="0,18 32,0 32,7 0,25" fill="#FACC15" />
        <polygon points="0,27 32,9 32,16 0,34" fill="#FACC15" />
      </svg>
    );
  }

  return (
    <img
      src={BRAND_LOGO_URL}
      alt="SST NITOKIN"
      referrerPolicy="no-referrer"
      onError={() => this.setState({failed:true})}
      className={`${SIZE_CLASSES[size]} shrink-0 object-contain select-none ${className}`}
    />
  );
}
}
