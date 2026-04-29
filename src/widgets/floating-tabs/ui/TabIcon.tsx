import { Icon, useTheme } from "react-native-paper"

export const TabIcon = (props: { focused: boolean, type: 'music' | 'playlist-music' | 'cog' }) => {
    const theme = useTheme()

    return (
        <Icon
            source={props.type}
            size={32}
            color={props.focused ? theme.colors.primary : theme.colors.secondary}
        />
    )
}