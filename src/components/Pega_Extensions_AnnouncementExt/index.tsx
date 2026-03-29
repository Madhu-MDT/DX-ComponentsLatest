import { withConfiguration } from '@pega/cosmos-react-core';
import { AppAnnouncement as PegaAppAnnouncement } from '@pega/cosmos-react-work';
import type { PConnFieldProps } from './PConnProps';
import StyledPegaExtensionsAnnouncementExtWrapper from './styles';
// interface for props
interface PegaExtensionsAnnouncementExtProps extends PConnFieldProps {
  // If any, enter additional props that only exist on TextInput here
  datasource: Array<any>;
  header: string;
  description: string;
  color: string;
  image: string;
}

// props passed in combination of props from property panel (config.json) and run time props from Constellation
// any default values in config.pros should be set in defaultProps at bottom of this file
function PegaExtensionsAnnouncementExt(props: PegaExtensionsAnnouncementExtProps) {
  const { header, description, datasource = [], image } = props;

  const col = props.color;

  const cc = col.split(',');
  let ind = 0;
  const fin = [];
  while (ind < cc.length) {
    if (cc[ind] === '') {
      ind += 1;
    } else {
      fin.push(cc[ind]);
      ind += 1;
    }
  }
  let finalc = '';
  if (fin.length === 1) {
    finalc = `${fin[0]},${fin[0]}`;
  } else {
    ind = 0;
    while (ind < fin.length) {
      if (ind === fin.length - 1) {
        finalc += fin[ind];
      } else {
        finalc += `${fin[ind]},`;
      }
      ind += 1;
    }
  }
  let details = [];
  // @ts-ignore
  if (datasource && datasource.source) {
    // @ts-ignore
    details = datasource.source.map((item) => {
      return item.name;
    });
  }

  // setting up columns for the work list table
  // going to get data for worklist to put into a table
  // data comes from calling a PCore function to get
  // get data from a data page and a PConnect function
  // to get getContextName

  return (
    <StyledPegaExtensionsAnnouncementExtWrapper>
      <PegaAppAnnouncement
        heading={header}
        description={description}
        details={details}
        image={image.replace(/ /g, '+')}
        style={{ background: `linear-gradient(to right,${finalc})` }}
      />
      <br />
    </StyledPegaExtensionsAnnouncementExtWrapper>
  );
}

export default withConfiguration(PegaExtensionsAnnouncementExt);
