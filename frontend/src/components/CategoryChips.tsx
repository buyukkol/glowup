import { Button, Wrap, WrapItem } from '@chakra-ui/react';

type MultipleProps = {
  multiple: true;
  categories: readonly string[];
  value: string[];
  onChange: (next: string[]) => void;
};

type SingleProps = {
  multiple?: false;
  categories: readonly string[];
  value: string;
  onChange: (next: string) => void;
};

export function CategoryChips(props: MultipleProps | SingleProps) {
  return (
    <Wrap>
      {props.categories.map((c) => {
        const isSelected = props.multiple
          ? props.value.includes(c)
          : props.value === c;

        return (
          <WrapItem key={c}>
            <Button
              size="sm"
              variant={isSelected ? 'solid' : 'outline'}
              colorScheme={isSelected ? 'blue' : 'gray'}
              onClick={() => {
                if (props.multiple) {
                  const next = isSelected
                    ? props.value.filter((v) => v !== c)
                    : [...props.value, c];
                  props.onChange(next);
                } else {
                  props.onChange(c);
                }
              }}
            >
              {c}
            </Button>
          </WrapItem>
        );
      })}
    </Wrap>
  );
}
