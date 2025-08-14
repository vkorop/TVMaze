const findDuplicatesAndThrowError = <T>(obj: T): T => {
    const values = Object.values(obj);
    const duplicates = values.filter((value, index, array) => array.indexOf(value) !== index);

    if (duplicates.length > 0) {
        throw new Error(`Duplicate values found in QueryKeys: ${duplicates.join(', ')}`);
    }

    return obj;
}

const Keys = {
    SEARCH_TVSHOWS: 'search-tvshows',
};

// All values must be unique to avoid cache issues
export const QueryKeys = findDuplicatesAndThrowError<typeof Keys>(Keys);
