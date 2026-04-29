import { LibraryScreen } from "@/screens/library/LibraryScreen";
import { createNativeStackNavigator, NativeStackNavigationProp } from "@react-navigation/native-stack";

export type LibraryStackParams = {
    Library: undefined
}

export const LibraryStack = createNativeStackNavigator<LibraryStackParams>({
    initialRouteName: 'Library',
    screens: {
        Library: {
            screen: LibraryScreen,
            options: {
                headerShown: false
            }
        }
    }
})
export type LibraryStackNavigationProp = NativeStackNavigationProp<LibraryStackParams>