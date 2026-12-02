import { AddIcon } from "@sanity/icons/Add";
import { Button, Grid } from "@sanity/ui";
import type {
  ArrayInputFunctionsProps,
  ArrayOfObjectsInputProps,
  ArrayOfPrimitivesInputProps,
  ArraySchemaType,
} from "sanity";

type AnyArrayInputProps =
  ArrayOfObjectsInputProps | ArrayOfPrimitivesInputProps;
type FunctionsProps = ArrayInputFunctionsProps<unknown, ArraySchemaType>;

/**
 * Sanity labels every list's add button "Add item", and the wording can only
 * be changed for all lists at once. This replaces the button of one list with
 * the same ghost button saying what it adds ("Add photo", "Add team member").
 * `max` greys it out once the list is full, with `fullMessage` on hover.
 */
export function addButtonLabel(
  label: string,
  { max, fullMessage }: { max?: number; fullMessage?: string } = {},
) {
  function AddButton(props: FunctionsProps) {
    const { schemaType, readOnly, value, onItemAppend, onValueCreate } = props;
    const full = max !== undefined && (value?.length ?? 0) >= max;
    const note = full ? fullMessage : readOnly ? "This can't be edited" : "";
    return (
      <Grid gap={1}>
        <Button
          icon={AddIcon}
          mode="ghost"
          padding={3}
          fontSize={1}
          text={label}
          title={note || undefined}
          disabled={readOnly || full}
          // Every list here holds one kind of item, so add that kind.
          onClick={() => onItemAppend(onValueCreate(schemaType.of[0] as never))}
        />
        {props.children}
      </Grid>
    );
  }

  return function ArrayInputWithLabel(props: AnyArrayInputProps) {
    // Both list kinds accept the same button; their prop types just differ.
    return props.renderDefault({
      ...props,
      arrayFunctions: AddButton,
    } as unknown as AnyArrayInputProps);
  };
}
