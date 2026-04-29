import { Appbar } from "react-native-paper"

type Props = {
    title: string
}

export const ScreenHeader = (p: Props) => {
    return (
        <Appbar.Header mode="center-aligned" elevated>
            <Appbar.BackAction />
            <Appbar.Content title={p.title} />
            <Appbar.Action icon="dots-horizontal" />
        </Appbar.Header>
    )
}