import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function GroupAvatars(props) {
  return (
    <AvatarGroup max={4}>
      <Avatar alt="Remy Sharp" src={props.img.icon} />
      <Avatar alt="Remy Sharp" src={props.img.icon2} />
      <Avatar alt="Remy Sharp" src={props.img.icon} />
    </AvatarGroup>
  );
}
